import { existsSync, readFileSync } from 'node:fs';

it('inclui o kit do taste-skill no bundle', () => {
  expect(existsSync('src/styles/system.css')).toBe(true);
  expect(existsSync('src/styles/motion.css')).toBe(true);
  expect(existsSync('public/assets/icons/github.svg')).toBe(true);
  expect(existsSync('public/assets/icons/linkedin.svg')).toBe(true);

  const main = readFileSync('src/main.tsx', 'utf8');
  expect(main).toContain("import './styles/system.css'");
  expect(main).toContain("import './styles/motion.css'");
});
