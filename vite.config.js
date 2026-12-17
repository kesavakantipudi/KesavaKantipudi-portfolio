import { createServer, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

// Render the same React tree at build time, including the fingerprinted PDF link.
const prerender = {
  name: 'portfolio-html',
  apply: 'build',
  async transformIndexHtml(html, { bundle }) {
    const pdf = Object.keys(bundle).find(file => file.endsWith('.pdf'));
    if (!pdf) throw new Error('Missing portfolio résumé');
    const server = await createServer({
      configFile: false,
      esbuild: { jsx: 'automatic' },
      server: { middlewareMode: true, hmr: false, watch: null },
      optimizeDeps: { noDiscovery: true }
    });
    try {
      const { default: App } = await server.ssrLoadModule('/src/App.jsx');
      const content = renderToString(createElement(App, { resumeUrl: '/' + pdf }));
      return html.replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
    } finally {
      await server.close();
    }
  }
};

export default defineConfig({
  plugins: [react(), prerender]
});
