# Identidade Visual do Portfólio — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reescrever o portfólio estático (cyber-terminal) em Vite + React 19 + TS + Tailwind v4, ampliando hierarquia e movimento com `taste-skill`, `transitions-dev` e `react-bits`, sem perder conteúdo e passando limpo no checker.

**Architecture:** Página única com 8 seções componentizadas, conteúdo extraído para `src/data/site.ts`, movimento centralizado em tokens do `transitions-dev` e um único fundo reativo ao ponteiro. O build Vite (base `/Carlosh/`) é publicado no GitHub Pages por Actions; o checker do `taste-skill` roda contra `dist/` e é o gate.

**Tech Stack:** Vite 7, React 19, TypeScript (strict), Tailwind v4 (`@tailwindcss/vite`), Vitest + Testing Library + jsdom, Playwright (smoke), GSAP `^3.13.0` + `@gsap/react` `^2.1.2` (SplitText).

**Spec:** `docs/superpowers/specs/2026-12-08-portfolio-identidade-visual-design.md`

## Global Constraints

- Base pública: `base: '/Carlosh/'` no `vite.config.ts`; nenhum asset por caminho absoluto de raiz.
- Construir em branch `feat/identidade-visual`; `main` só recebe no fim (Task 16).
- TypeScript `strict: true`; nenhum `any` novo.
- Zero formulário, zero envio de e-mail, zero endpoint e zero chave pública.
- Toda duração/easing de movimento vem de token (`--duration-*`, `--ease-*`); proibido `ms`/`s` hardcoded em CSS/JS de animação.
- Proibido reveal no scroll, tilt 3D, e qualquer movimento autônomo contínuo (`scroll-reveal`, `hover-move`, `loop-pause` do checker).
- Texto visível é imutável: nenhuma frase nova, nenhuma removida (paridade validada na Task 14).
- Contagens fixas de conteúdo: 8 seções, 4 projetos, 3 grupos de skills × 4 itens, 3 certificações, 3 experiências, 2 formações, 4 destaques do "sobre", 2 redes sociais, 3 comandos no terminal.
- Paleta: `--bg-deep #05070e`, `--accent-cyan #00e5ff`, `--accent-neon-red #ff2a5f` (vermelho = sinal, no máximo 1 uso por seção).

## Review Focus

1. **`prefers-reduced-motion: reduce`** — todo conteúdo deve aparecer estático e completo; SplitText mostra o texto inteiro, o fundo não anima e o terminal não digita.
2. **URL direta com âncora** (`/Carlosh/#projetos`) — a página carrega, rola até a seção e a nav marca o item correto; nenhum reveal deixa bloco invisível.
3. **Navegação por teclado** — filtros de projetos e acordeão de certificações alcançáveis por Tab, com `aria-pressed`/`aria-expanded` corretos e Enter/Espaço funcionando.
4. **Viewport de 390 px** — nenhum overflow horizontal, acentos do português renderizam e o grid de competências não corta texto.
5. **Falha de fonte/tema** — com Google Fonts bloqueado, o texto continua legível (fallback declarado) e nada depende de classe aplicada por JS para ficar visível.

---

### Task 1: Scaffold Vite + tooling, legado preservado

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`, `.gitignore`, `vitest.config.ts`, `src/App.test.tsx`
- Move: `index.html` → `legacy/index.html`, `styles.css` → `legacy/styles.css`, `main.js` → `legacy/main.js`

**Interfaces:**
- Produces: `App()` componente raiz; scripts npm `dev`, `build`, `preview`, `test`; alias `@/` → `src/`.

- [ ] **Step 1: Criar branch e scaffold**

```bash
cd /home/carlosh/Carlosh && git checkout -b feat/identidade-visual
mkdir -p legacy && git mv index.html legacy/index.html && git mv styles.css legacy/styles.css && git mv main.js legacy/main.js
npm create vite@latest . -- --template react-ts   # mantém legacy/ e docs/
npm install
```

- [ ] **Step 2: Instalar Tailwind v4, Vitest e Playwright**

```bash
npm i -D @tailwindcss/vite tailwindcss vitest jsdom @testing-library/react @testing-library/jest-dom @vitejs/plugin-react @playwright/test
npm i gsap@^3.13.0 @gsap/react@^2.1.2
```

- [ ] **Step 3: Escrever o teste que falha**

`src/App.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import App from './App';

it('renderiza o título da página', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Carlos Henrique');
});
```

- [ ] **Step 4: Rodar e ver falhar**

Run: `npx vitest run src/App.test.tsx`
Expected: FAIL — `App` ainda é o template do Vite.

- [ ] **Step 5: Implementar `App()` mínimo e configurar**

`vite.config.ts` deve conter `base: '/Carlosh/'`, `plugins: [react(), tailwindcss()]` e `resolve.alias['@'] = '/src'`. `index.html` mínimo com `<html lang="pt-BR">` e `<div id="root">`.

- [ ] **Step 6: Rodar e ver passar, depois build**

Run: `npx vitest run src/App.test.tsx && npm run build`
Expected: PASS e `dist/index.html` gerado.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "chore: scaffold vite react ts tailwind e preserva legado"
```

---

### Task 2: Tokens de design e tema

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/tokens.test.ts`
- Modify: `src/main.tsx` (importar os CSS)

**Interfaces:**
- Produces: variáveis `--bg-deep`, `--accent-cyan`, `--accent-neon-red`, `--font-display`, `--font-body`, `--font-mono` e todos os `--duration-*`/`--ease-*` do `_root.css` do `transitions-dev`.

- [ ] **Step 1: Teste dos tokens**

```ts
import { readFileSync } from 'node:fs';
const css = readFileSync('src/styles/tokens.css', 'utf8');
it.each(['--bg-deep', '--accent-cyan', '--accent-neon-red', '--duration-fast', '--duration-quick', '--ease-smooth-out'])('define %s', (v) => {
  expect(css).toContain(v + ':');
});
it('declara fallback para quando a fonte web falhar', () => {
  expect(css).toMatch(/--font-body:[^;]*,\s*sans-serif/);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `npx vitest run src/styles/tokens.test.ts` → FAIL (arquivo inexistente).

- [ ] **Step 3: Criar `tokens.css`**

Copiar o bloco `:root` de `~/transitions.dev/skills/transitions-dev/_root.css` inteiro e adicionar as variáveis de marca com os valores do Global Constraints. `base.css` define `body` com `--font-body` (com fallback `sans-serif`), títulos com `--font-display` e escala via `clamp()` (no máximo 3 tamanhos por seção), `html { background: var(--bg-deep) }`, `::selection` ciano e **um único** nível de superfície (`--surface-1`), sem empilhar vidros.

- [ ] **Step 4: Rodar e ver passar** — `npx vitest run src/styles/tokens.test.ts` → PASS.

- [ ] **Step 5: Commit** — `git commit -m "feat: tokens de marca e movimento"`

---

### Task 3: Kit do taste-skill e classes de movimento

**Files:**
- Create: `public/assets/system.css`, `public/assets/motion/motion.css`, `public/assets/icons/` (saída de `scripts/icons.mjs`)
- Test: `src/styles/kit.test.ts`

**Interfaces:**
- Consumes: nenhum.
- Produces: classes `card` (lift 2 px + zoom 1.02) e `footer.closing` disponíveis globalmente; `data-motion` no `<html>`.

- [ ] **Step 1: Teste de existência e import**

```ts
import { existsSync, readFileSync } from 'node:fs';
it('kit instalado', () => {
  expect(existsSync('public/assets/system.css')).toBe(true);
  expect(existsSync('public/assets/motion/motion.css')).toBe(true);
  expect(readFileSync('src/styles/base.css', 'utf8')).toContain('motion/motion.css');
});
```

- [ ] **Step 2: Rodar e ver falhar.** Expected: FAIL.

- [ ] **Step 3: Copiar o kit**

```bash
mkdir -p public/assets/motion public/assets/icons
cp ~/taste-skill/skills/taste-skill/assets/system.css public/assets/system.css
cp ~/taste-skill/skills/taste-skill/assets/motion/motion.css public/assets/motion/motion.css
cd ~/taste-skill/skills/taste-skill && node scripts/icons.mjs github linkedin --out /home/carlosh/Carlosh/public/assets/icons
```

Importar `/assets/motion/motion.css` em `base.css` e pôr `data-motion` no `<html>`.

- [ ] **Step 4: Rodar e ver passar; build copia o kit** — `npx vitest run src/styles/kit.test.ts && npm run build && ls dist/assets/system.css`.

- [ ] **Step 5: Commit** — `git commit -m "feat: kit do taste-skill e motion"`

---

### Task 4: Camada de dados

**Files:**
- Create: `src/data/site.ts`, `src/data/site.test.ts`, `src/data/types.ts`

**Interfaces:**
- Produces:
  ```ts
  export type Project = { id: string; title: string; description: string; category: 'ai' | 'dev' | 'infra'; tag: string; techs: string[]; link: string; org: string };
  export type SkillGroup = { title: string; items: string[] };
  export const hero: { nameLine1: string; nameLine2: string; headline: string; summary: string; badges: string[] };
  export const about: { body: string[]; highlights: { title: string; text: string }[] };
  export const education: { org: string; degree: string; detail: string }[];
  export const skillGroups: SkillGroup[];
  export const experience: { role: string; org: string; period: string; bullets: string[] }[];
  export const projects: Project[];
  export const certifications: { title: string; issuer: string; detail: string }[];
  export const contact: { heading: string; body: string; linkedin: string; github: string };
  ```

- [ ] **Step 1: Teste das contagens e de um valor-âncora por seção**

```ts
import * as s from './site';
it('preserva as contagens', () => {
  expect(s.projects).toHaveLength(4);
  expect(s.skillGroups).toHaveLength(3);
  expect(s.skillGroups.flatMap((g) => g.items)).toHaveLength(12);
  expect(s.certifications).toHaveLength(3);
  expect(s.experience).toHaveLength(3);
  expect(s.education).toHaveLength(2);
  expect(s.about.highlights).toHaveLength(4);
});
it('mantém textos-âncora', () => {
  expect(s.projects.map((p) => p.title)).toContain('Sistema de Chatbot Inteligente & Fine-Tuning');
  expect(s.hero.nameLine2).toBe('Aguiar Caldas');
  expect(s.skillGroups[0].items).toEqual(['Python', 'Java', 'JavaScript', 'Shell Script / Bash']);
});
```

- [ ] **Step 2: Rodar e ver falhar.** Expected: FAIL — módulo não existe.

- [ ] **Step 3: Extrair o conteúdo de `legacy/index.html`**

Copiar **literalmente** o texto (incluindo `&` já decodificado) para os exports acima. Não reescrever frases. `projects[].category` vem de `data-category` (valores observados: `ai`, `ai`, `dev`, `infra`).

- [ ] **Step 4: Rodar e ver passar** — `npx vitest run src/data/site.test.ts` → PASS.

- [ ] **Step 5: Commit** — `git commit -m "feat: dados tipados do site"`

---

### Task 5: Shell de layout (skip link, nav, footer)

**Files:**
- Create: `src/components/layout/SkipLink.tsx`, `src/components/layout/Nav.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/Layout.tsx`, `src/components/layout/Nav.test.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `App` (Task 1).
- Produces: `<Layout>{children}</Layout>`; nav com 8 âncoras na ordem `#hero, #sobre, #formacao, #competencias, #experiencia, #projetos, #certificacoes, #contato`.

- [ ] **Step 1: Teste da nav, skip link e voltar ao topo**

```tsx
it('primeiro foco é o skip link e a nav tem 8 âncoras', () => {
  const { container } = render(<Layout><main /></Layout>);
  const first = container.querySelector('a, button')!;
  expect(first).toHaveAttribute('href', '#conteudo');
  expect(screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('#')).length).toBeGreaterThanOrEqual(8);
});
it('tem botão de voltar ao topo', () => {
  render(<Layout><main /></Layout>);
  expect(screen.getByRole('button', { name: /voltar ao topo/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Rodar e ver falhar.**

- [ ] **Step 3: Implementar**

`SkipLink` = `<a href="#conteudo" class="skip-link">Ir para o conteúdo</a>` (primeiro nó focável). `Nav` fixa, marca do site, 8 links; estado ativo via `IntersectionObserver` (sem barra de progresso). `BackToTop` botão fixo, visível após 600 px de scroll. `Footer` com `class="closing"`, ano e crédito.

- [ ] **Step 4: Rodar e ver passar** — `npx vitest run src/components/layout/Nav.test.tsx`.

- [ ] **Step 5: Commit** — `git commit -m "feat: layout base com skip link e nav fixa"`

---

### Task 6: Hero (SplitText + terminal de escrita única)

**Files:**
- Create: `src/components/sections/Hero.tsx`, `src/components/ui/TerminalCard.tsx`, `src/components/ui/SplitText.tsx`, `src/components/sections/Hero.test.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `hero` (Task 4); `SplitText` copiado de `public/r/SplitText-TS-TW.json` (`jq -r '.files[0].content'`).
- Produces: seção `#hero`; `TerminalCard({ commands: {cmd: string; output: string}[] })` que escreve os 3 comandos **uma única vez** ao entrar na viewport.

- [ ] **Step 1: Teste do hero**

```tsx
it('mostra nome, 2 CTAs e 3 comandos do terminal', () => {
  render(<Hero />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Carlos Henrique Aguiar Caldas');
  expect(screen.getAllByRole('link', { name: /trajetória|contato/i })).toHaveLength(2);
  expect(screen.getAllByTestId('terminal-command')).toHaveLength(3);
});
it('com reduced motion mostra o nome inteiro sem animar', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  render(<Hero />);
  expect(screen.getByText('Carlos Henrique')).toBeVisible();
});
```

- [ ] **Step 2: Rodar e ver falhar.**

- [ ] **Step 3: Implementar**

`SplitText` recebe `text`, `className`, `tag`. Quando `matchMedia('(prefers-reduced-motion: reduce)').matches`, renderiza o texto plano e não registra GSAP. `TerminalCard` digita com `setTimeout` encadeado, roda uma vez e cancela no unmount; sob reduced motion, renderiza tudo estático.

- [ ] **Step 4: Rodar e ver passar; verificar sem scroll-reveal** — o hero pode animar na entrada; nada abaixo dele pode.

- [ ] **Step 5: Commit** — `git commit -m "feat: hero com splittext e terminal de escrita unica"`

---

### Task 7: Sobre e Formação

**Files:**
- Create: `src/components/sections/About.tsx`, `src/components/sections/Education.tsx`, `src/components/sections/About.test.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `about`, `education` (Task 4).
- Produces: `#sobre` (4 destaques) e `#formacao` (2 cartões).

- [ ] **Step 1: Teste** — `expect(screen.getAllByTestId('about-highlight')).toHaveLength(4)` e `expect(screen.getAllByTestId('education-card')).toHaveLength(2)` e `expect(screen.getByText('Bacharelado em Inteligência Artificial')).toBeInTheDocument()`.
- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** — sem classes `reveal`; conteúdo visível em repouso.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Commit** — `git commit -m "feat: secoes sobre e formacao"`

---

### Task 8: Competências e Experiência

**Files:**
- Create: `src/components/sections/Skills.tsx`, `src/components/sections/Experience.tsx`, `src/components/sections/Skills.test.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `skillGroups`, `experience` (Task 4).
- Produces: `#competencias` (3 grupos, 12 itens) e `#experiencia` (3 entradas com período e bullets).

- [ ] **Step 1: Teste**

```tsx
it('renderiza 3 grupos com 12 skills e 3 experiencias', () => {
  render(<><Skills /><Experience /></>);
  expect(screen.getAllByTestId('skill-item')).toHaveLength(12);
  expect(screen.getAllByTestId('timeline-item')).toHaveLength(3);
});
```

- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** — `data-testid` nos itens; grid 12 colunas, bordas iguais.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Commit** — `git commit -m "feat: secoes competencias e experiencia"`

---

### Task 9: Projetos com filtros acessíveis

**Files:**
- Create: `src/components/sections/Projects.tsx`, `src/components/ui/ProjectCard.tsx`, `src/components/sections/Projects.test.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `projects` (Task 4).
- Produces: `#projetos`; filtros `all | ai | dev | infra` como `<button aria-pressed>`; cards com classe `card` (lift 2 px + zoom da arte).

- [ ] **Step 1: Teste de filtro e acessibilidade**

```tsx
it('filtra por categoria e mantém aria-pressed', async () => {
  render(<Projects />);
  expect(screen.getAllByTestId('project-card')).toHaveLength(4);
  await userEvent.click(screen.getByRole('button', { name: 'IA' }));
  expect(screen.getAllByTestId('project-card')).toHaveLength(2);
  expect(screen.getByRole('button', { name: 'IA' })).toHaveAttribute('aria-pressed', 'true');
});
it('filtra pelo teclado', async () => {
  render(<Projects />);
  const ia = screen.getByRole('button', { name: 'IA' });
  ia.focus();
  await userEvent.keyboard('{Enter}');
  expect(screen.getAllByTestId('project-card')).toHaveLength(2);
});
```

- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** — estado local `category`; `aria-pressed` no botão ativo; link do projeto com `target="_blank" rel="noopener noreferrer"`.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Commit** — `git commit -m "feat: projetos com filtros acessiveis"`

---

### Task 10: Certificações em acordeão (transitions-dev)

**Files:**
- Create: `src/components/sections/Certifications.tsx`, `src/components/sections/Certifications.test.tsx`
- Modify: `src/styles/base.css` (colar o snippet `21-accordion.md` adaptado às classes)

**Interfaces:**
- Consumes: `certifications` (Task 4); tokens (Task 2); snippet `21-accordion.md` do `transitions-dev`.
- Produces: `#certificacoes` com 3 itens; cada gatilho com `aria-expanded` e `aria-controls`.

- [ ] **Step 1: Teste** — clicar no primeiro gatilho muda `aria-expanded` de `false` para `true` e revela o detalhe; clicar de novo fecha.
- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** — usar as durações `var(--duration-fast)`/`var(--ease-smooth-out)`; sem altura fixa em px.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Commit** — `git commit -m "feat: certificacoes em acordeao"`

---

### Task 11: Contato como fechamento

**Files:**
- Create: `src/components/sections/Contact.tsx`, `src/components/sections/Contact.test.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `contact` (Task 4); ícones de `public/assets/icons/` (Task 3).
- Produces: `#contato` com 1 CTA dominante (LinkedIn) e 1 secundário (GitHub); **nenhum** `<form>`.

- [ ] **Step 1: Teste**

```tsx
it('nao tem formulario e tem 2 acoes', () => {
  const { container } = render(<Contact />);
  expect(container.querySelector('form')).toBeNull();
  expect(screen.getAllByRole('link')).toHaveLength(2);
});
```

- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** — bloco desenhado como peça própria (não `text-only`), `footer.closing` logo abaixo.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Commit** — `git commit -m "feat: contato como fechamento sem formulario"`

---

### Task 12: Fundo reativo ao ponteiro

**Files:**
- Create: `src/components/ui/NeuralBackground.tsx`, `src/components/ui/NeuralBackground.test.tsx`
- Modify: `src/App.tsx` (montar só no hero)

**Interfaces:**
- Produces: `NeuralBackground({ density?: number })`; desenha em `<canvas>` e só reage a `pointermove`; sem `requestAnimationFrame` contínuo ocioso.

- [ ] **Step 1: Teste**

```tsx
it('nao anima sozinho e respeita reduced motion', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  render(<NeuralBackground />);
  expect(screen.getByTestId('neural-canvas')).toHaveAttribute('data-static', 'true');
});
it('registra pointermove quando animado', () => {
  render(<NeuralBackground />);
  expect(window.addEventListener).toHaveBeenCalledWith('pointermove', expect.any(Function));
});
```

- [ ] **Step 2: Rodar e ver falhar.**
- [ ] **Step 3: Implementar** — desenhar um frame ao montar e um por `pointermove` (throttle por `requestAnimationFrame`), limpar listeners e `cancelAnimationFrame` no unmount; `data-static="true"` e nada de listener sob reduced motion.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Commit** — `git commit -m "feat: fundo reativo ao ponteiro sem loop autonomo"`

---

### Task 13: SEO e descoberta

**Files:**
- Create: `public/robots.txt`, `public/sitemap.xml`, `src/seo.test.ts`
- Modify: `index.html` (title, description, OG, JSON-LD, canonical)

**Interfaces:**
- Produces: `dist/robots.txt`, `dist/sitemap.xml`, `<link rel="canonical">` com `https://chenriqueagc-cyber.github.io/Carlosh/`.

- [ ] **Step 1: Teste sobre `dist` (rodar após build)**

```ts
it('publica metadados e descoberta', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  expect(html).toContain('rel="canonical"');
  expect(html).toContain('"@type": "Person"');
  expect(existsSync('dist/robots.txt')).toBe(true);
  expect(readFileSync('dist/sitemap.xml', 'utf8')).toContain('/Carlosh/');
});
```

- [ ] **Step 2: Rodar e ver falhar** — `npm run build && npx vitest run src/seo.test.ts`.
- [ ] **Step 3: Implementar** — copiar title/description/OG/JSON-LD do `legacy/index.html`, trocar `og:url` para a URL do Pages.
- [ ] **Step 4: Rodar e ver passar.**
- [ ] **Step 5: Commit** — `git commit -m "feat: seo e descoberta"`

---

### Task 14: Paridade de texto com o site antigo

**Files:**
- Create: `scripts/parity.mjs`, `scripts/parity.test.mjs`

**Interfaces:**
- Consumes: `legacy/index.html`, `dist/index.html`.
- Produces: `node scripts/parity.mjs` sai com código 1 e lista as frases faltantes/sobrando.

- [ ] **Step 1: Teste do extrator**

```js
test('normaliza espaços, entidades e ignora o formulário removido', () => {
  const out = extract('<p>Ol&aacute; &amp; tchau</p><form><label>Nome</label></form>');
  expect(out).toEqual(['Olá & tchau']);
});
```

- [ ] **Step 2: Rodar e ver falhar** — `node --test scripts/parity.test.mjs`.
- [ ] **Step 3: Implementar** — remover `<script>`, `<style>`, `<svg>`, `<form>`; decodificar entidades; colapsar espaços; comparar conjuntos de frases com comprimento ≥ 4.
- [ ] **Step 4: Rodar contra o build** — `npm run build && node scripts/parity.mjs`; corrigir qualquer diferença no `site.ts` (não no legado).
- [ ] **Step 5: Commit** — `git commit -m "test: paridade de texto com o site antigo"`

---

### Task 15: Checker do taste-skill e correções

**Files:**
- Modify: componentes e CSS conforme os FAILs.

**Interfaces:**
- Consumes: `dist/`.

- [ ] **Step 1: Rodar o checker**

```bash
node ~/taste-skill/skills/taste-skill/scripts/consistency.mjs dist/index.html --root dist --page software
```

- [ ] **Step 2: Corrigir FAILs por ordem** — `scroll-reveal`, `hover-move`, `loop-pause`, `forms`, `contrast`, `right-edge` têm prioridade.
- [ ] **Step 3: Rodar até zero FAIL** — o exit code deve ser 0.
- [ ] **Step 4: Rodar os screenshots e o peso do bundle**

```bash
node ~/taste-skill/skills/taste-skill/scripts/shoot.mjs dist/index.html --root dist --out .shots
node ~/taste-skill/skills/taste-skill/scripts/perf.mjs dist/index.html --root dist
```

Revisar 1440/1024/768/390 e confirmar bundle inicial < 250 KB gzip.
- [ ] **Step 5: Commit** — `git commit -m "fix: zera fails do checker de consistencia"`

---

### Task 16: Smoke E2E, deploy e merge

**Files:**
- Create: `e2e/smoke.spec.ts`, `playwright.config.ts`, `.github/workflows/deploy.yml`
- Modify: `package.json` (`test:e2e`), `README.md`

**Interfaces:**
- Produces: workflow que faz `npm ci && npm run build` e publica `dist` no Pages.

- [ ] **Step 1: Escrever o smoke**

```ts
test('navega e filtra', async ({ page }) => {
  await page.goto('/Carlosh/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Carlos Henrique');
  await page.getByRole('link', { name: /projetos/i }).first().click();
  await expect(page.locator('#projetos')).toBeVisible();
  await page.getByRole('button', { name: 'IA' }).click();
  await expect(page.locator('[data-testid="project-card"]')).toHaveCount(2);
  const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollW).toBeLessThanOrEqual(390 + 1);
});

test('abre por URL direta com âncora', async ({ page }) => {
  await page.goto('/Carlosh/#projetos');
  await expect(page.locator('#projetos')).toBeInViewport();
  await expect(page.getByRole('link', { name: /projetos/i }).first()).toHaveAttribute('aria-current', 'page');
});
```

- [ ] **Step 2: Rodar e ver falhar/passar conforme esperado** — `npx playwright test --project=mobile`.
- [ ] **Step 3: Criar o workflow** — `actions/checkout`, `setup-node@v4` (node 24), `npm ci`, `npm run build`, `upload-pages-artifact`, `deploy-pages`; permissões `pages: write`, `id-token: write`.
- [ ] **Step 4: Rodar a suíte completa** — `npm test && npm run build && node scripts/parity.mjs && npx playwright test`.
- [ ] **Step 5: Commit e merge**

```bash
git add -A && git commit -m "ci: deploy no pages e smoke e2e"
git checkout main && git merge --no-ff feat/identidade-visual
git push origin main
```
