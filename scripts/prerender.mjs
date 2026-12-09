import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const MARKER = '<!-- prerender -->';

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
  const html = await readFile('dist/index.html', 'utf8');

  if (!html.includes(MARKER)) {
    throw new Error(`prerender: marcador ${MARKER} não encontrado em dist/index.html`);
  }

  await writeFile('dist/index.html', html.replace(/\s*<!-- prerender -->\s*/, () => render()));
  console.log('prerender: dist/index.html gerado com o HTML das seções');
} finally {
  await vite.close();
}
