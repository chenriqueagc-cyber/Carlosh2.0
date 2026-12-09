import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/tokens.css', 'utf8');

it.each([
  '--bg-deep',
  '--accent-cyan',
  '--accent-neon-red',
  '--duration-fast',
  '--duration-quick',
  '--ease-smooth-out',
])('define %s', (token) => {
  expect(css).toContain(token + ':');
});

it('declara fallback para quando a fonte web falhar', () => {
  expect(css).toMatch(/--font-body:[^;]*,\s*sans-serif/);
});
