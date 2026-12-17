import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import handler from '../api/contact.js';
import { FIELD_LIMIT } from '../src/contactValidation.js';

const valid = { name: ' Test User ', email: 'test@example.org', subject: 'Hello', message: 'Test message' };
const webhook = 'https://discord.com/api/webhooks/test/mock';

async function request(t, body, { stream = false, method = 'POST', configured = true, status = 204 } = {}) {
  const previous = process.env.DISCORD_WEBHOOK_URL;
  t.after(() => {
    if (previous === undefined) delete process.env.DISCORD_WEBHOOK_URL;
    else process.env.DISCORD_WEBHOOK_URL = previous;
  });
  if (configured) process.env.DISCORD_WEBHOOK_URL = webhook;
  else delete process.env.DISCORD_WEBHOOK_URL;

  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, webhook);
    calls.push(JSON.parse(options.body));
    return { ok: status === 204, status };
  });
  const req = stream ? Readable.from([Buffer.from(body)]) : { body };
  req.method = method;
  const res = {
    calls,
    setHeader(key, value) { this[key] = value; },
    status(code) { this.code = code; return this; },
    json(payload) { this.body = payload; }
  };
  await handler(req, res);
  return res;
}

test('accepts a JSON body already parsed by the serverless runtime', async t => {
  const res = await request(t, valid);
  assert.equal(res.code, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.calls.length, 1);
  assert.deepEqual(res.calls[0].embeds[0].fields.map(f => f.value), ['Test User', valid.email, valid.subject, valid.message]);
});

test('keeps a full-length message intact on streamed requests', async t => {
  const message = 'a'.repeat(FIELD_LIMIT);
  const res = await request(t, JSON.stringify({ ...valid, message }), { stream: true });
  assert.equal(res.code, 200);
  assert.equal(res.calls[0].embeds[0].fields[3].value, message);
});

for (const [label, body, code, options] of [
  ['non-POST', '', 405, { method: 'GET' }],
  ['missing configuration', valid, 503, { configured: false }],
  ['invalid JSON', '{', 400, { stream: true }],
  ['missing fields', { name: '  ' }, 400],
  ['malformed email', { ...valid, email: 'a@' }, 400],
  ['excess message length', { ...valid, message: 'x'.repeat(FIELD_LIMIT + 1) }, 400],
  ['oversize pre-parsed request', { ...valid, name: 'a'.repeat(17000) }, 413],
  ['oversize streamed request', 'a'.repeat(17000), 413, { stream: true }]
]) {
  test(`rejects ${label} before delivery`, async t => {
    const res = await request(t, body, options);
    assert.equal(res.code, code);
    assert.equal(res.calls.length, 0);
  });
}

test('reports a failed delivery without exposing webhook details', async t => {
  t.mock.method(console, 'error', () => {});
  const res = await request(t, valid, { status: 500 });
  assert.equal(res.code, 502);
  assert.equal(res.calls.length, 1);
  assert.ok(!res.body.error.includes(webhook));
});
