import { validateContact, normalizeContact } from '../src/contactValidation.js';

const MAX_BODY_BYTES = 16 * 1024;
const WEBHOOK_TIMEOUT_MS = 10000;
const DISCORD_WEBHOOK_URL_REGEX = /^https:\/\/discord\.com\/api\/webhooks\/.+$/;

function parseBody(body) {
  const raw = typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
    throw Object.assign(new Error('Request body too large.'), { statusCode: 413 });
  }
  try {
    return JSON.parse(raw.toString());
  } catch {
    throw Object.assign(new Error('Invalid JSON payload.'), { statusCode: 400 });
  }
}

async function readJsonBody(req) {
  // A serverless runtime may have already consumed and parsed the request.
  if (req.body !== undefined) return parseBody(req.body);
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += Buffer.byteLength(chunk);
    if (size <= MAX_BODY_BYTES) chunks.push(Buffer.from(chunk));
  }
  if (size > MAX_BODY_BYTES) {
    throw Object.assign(new Error('Request body too large.'), { statusCode: 413 });
  }
  return parseBody(Buffer.concat(chunks));
}

function buildDiscordPayload(data) {
  return {
    username: 'Portfolio Contact',
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: 'New message from the contact form',
        color: 0xb9f96b,
        fields: [
          { name: 'Name', value: data.name, inline: true },
          { name: 'Email', value: data.email, inline: true },
          { name: 'Subject', value: data.subject, inline: false },
          { name: 'Message', value: data.message, inline: false }
        ],
        timestamp: new Date().toISOString(),
        footer: { text: 'Kesava Kantipudi Portfolio' }
      }
    ]
  };
}

async function sendToDiscord(payload) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl || !DISCORD_WEBHOOK_URL_REGEX.test(webhookUrl)) {
    throw new Error('Discord webhook is not configured.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Discord webhook rejected the message (${response.status}).`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  if (!process.env.DISCORD_WEBHOOK_URL) {
    return res.status(503).json({ error: 'Contact service is not configured.' });
  }

  let payload;
  try {
    payload = await readJsonBody(req);
  } catch (error) {
    return res.status(error.statusCode || 400).json({ error: error.message });
  }

  const data = normalizeContact(payload);
  const errors = validateContact(data);

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'Validation failed.', errors });
  }

  try {
    await sendToDiscord(buildDiscordPayload(data));
  } catch (error) {
    console.error('Failed to send contact message to Discord:', error);
    return res.status(502).json({ error: 'Failed to send your message. Please try again.' });
  }

  return res.status(200).json({ success: true, message: 'Message sent successfully.' });
}
