# Design — Amplificação da identidade visual do portfólio

Data: 2026-12-08
Autor: Carlos Henrique Aguiar Caldas + agente
Status: aguardando aprovação

## Contexto e intenção

O site é um portfólio de exibição (preenchimento de perfil profissional), hoje em três arquivos estáticos: `index.html` (977 linhas), `styles.css` (1.891) e `main.js` (395), publicado via GitHub Pages a partir de `github.com/chenriqueagc-cyber/Carlosh`.

A identidade atual já é coerente e será **mantida**: fundo `#05070e`, ciano `#00e5ff`, vermelho neon `#ff2a5f`, Inter + Space Grotesk + JetBrains Mono, canvas de rede neural, cartão-terminal `caldas@neural-core`, 8 seções, 4 projetos.

O objetivo não é “mais efeito”. É **hierarquia, contenção e movimento com intenção** — fazer o olho pousar no lugar certo, usando as skills instaladas com as ferramentas padrão delas.

## Objetivos

1. Preservar 100% do conteúdo atual: 8 seções, 4 projetos, formação, competências, experiência, certificações, contato, links e JSON-LD.
2. Manter a linguagem cyber-terminal, elevando o acabamento (bordas iguais, um sistema, tipografia disciplinada).
3. Uma seção por tela no desktop, com nav fixa e footer de fechamento.
4. Movimento com intenção e em conformidade com o checker: entrada de hero, resposta ao ponteiro e um momento por seção; nada autônomo contínuo.
5. Deploy contínuo no GitHub Pages, sem quebrar a URL pública atual.

## Não-objetivos

- Não reescrever o copy, exceto erros factuais que eu aponte separadamente.
- Não adicionar blog, CMS, i18n ou alternância claro/escuro.
- Não migrar para Next.js ou Astro.
- Não usar fotografias: o site é tipográfico e continua sem imagens raster.
- Não criar páginas novas; permanece uma página com âncoras.

## Anti-objetivos (falham mesmo se tecnicamente funcionar)

- Ficar mais lento que hoje, ou piscar fundo branco no carregamento.
- Efeitos competindo (canvas + shader + reveal simultâneos no mesmo bloco).
- Perder acessibilidade: foco visível, contraste AA, `prefers-reduced-motion`.
- Inchar o bundle com bibliotecas pesadas para efeito decorativo.

## Restrições

- Node 24 disponível; Chrome instalado; **ffmpeg ausente** (sem conversão WebP/vídeo).
- GitHub Pages em `/Carlosh/` → `base: '/Carlosh/'` no Vite.
- Hoje: 0 `<img>`, 40 SVGs inline, nenhuma dependência externa além do Google Fonts.
- `taste-skill`: projeto existente constrói na própria stack; componentes adotam o markup/classes do `assets/starter.html`, e o kit vai para `public/assets`, carregado como arquivos estáticos. O checker roda contra o build (`--root dist`).
- `transitions-dev`: `_root.css` é copiado **uma vez** e importado; todos os snippets leem os tokens `--duration-*`, `--ease-*`.
- `react-bits`: componentes React copiados de `public/r/<Name>-<LANG>-<STYLE>.json` com dependências exatas; nunca copiar `src/demo/**` nem `src/constants/code/**`.

## Abordagens consideradas

| | Como | Trade-off | Decisão |
|---|---|---|---|
| **A. Vite + React 19 + TS + Tailwind v4** | Reescreve as seções como componentes; habilita react-bits, transitions-dev e o kit do taste-skill | Reescrita completa, bundle de ~150–250 KB, workflow de Actions | **Escolhida** |
| B. Astro + ilhas React | HTML estático por padrão, melhor Lighthouse | Dois modelos mentais, configuração maior | Descartada: ganho de performance não compensa a complexidade agora |
| C. Estático + Tailwind CLI | Risco mínimo | Exclui react-bits por ser React | Descartada: contraria o pedido de usar as ferramentas padrão das skills |

## Arquitetura

- **Stack:** Vite 7, React 19, TypeScript, Tailwind v4 (`@tailwindcss/vite`), sem router (página única com âncoras).
- **Estrutura:**
  ```
  src/
    components/
      layout/     Nav, Footer, SkipLink
      sections/   Hero, Sobre, Formacao, Competencias, Experiencia, Projetos, Certificacoes, Contato
      ui/         Badge, Button, SectionHeading, TerminalCard, ProjectCard, Reveal
    data/         conteudo.ts (seções), projetos.ts, competencias.ts, certificacoes.ts
    styles/       tokens.css (@root), base.css, utilities
    assets/
  public/assets/  kit do taste-skill (system.css, starter refs) + ícones locais
  index.html      meta, OG, JSON-LD preservados
  ```
- **Conteúdo:** migrar o texto para `src/data/*.ts` tipado e renderizar em JSX. Nenhum texto novo além de rótulos de acessibilidade.
- **Estado:** apenas UI local (menu mobile, filtro de projetos, acordeões). Sem biblioteca de estado.
- **Movimento:** `_root.css` do transitions-dev como fonte única de durações/easings; reveals por `IntersectionObserver` lendo os tokens; react-bits apenas onde justificado.

## Sistema visual (decisões)

- **Paleta:** ciano é a única cor de ação. Vermelho vira **sinal** (1 uso de ênfase por tela: badge, erro, destaque). O gradiente arco-íris só permanece onde não compete com texto.
- **Tipografia:** Space Grotesk para display, Inter para corpo, JetBrains Mono para metadados. Máximo 3 tamanhos por seção, via `clamp()`.
- **Layout:** container único com bordas laterais iguais, grid de 12 colunas, seção = viewport no desktop (`1440×900`), nav fixa, `footer.closing`. Exceção: **Projetos ocupa 2 telas** (o checker aceita 1 ou 2); as 4 peças continuam visíveis, sem carrossel nem abas temporizadas.
- **Superfícies:** um único nível de vidro (remover camadas de glass concorrentes).

## Uso das skills (mapa)

| Skill | Onde entra | Escopo |
|---|---|---|
| `taste-skill` | Sistema, layout, hero, checker | Kit em `public/assets`; markup das seções seguindo o starter; `consistency.mjs` + `gate.mjs` no build |
| `transitions-dev` | Micro-interações e um momento por seção | `_root.css` uma vez; lift de 2 px + zoom 1.02 nos 4 projetos, acordeão nas certificações, texto do terminal escrito uma vez ao entrar |
| `react-bits` | Hero | `SplitText` no nome. Fundo próprio, reagindo só ao ponteiro (canvas existente reescrito); backgrounds autônomos do react-bits ficam de fora porque violam `loop-pause` |
| `webapp-testing` | Verificação | Smoke de navegação, links e filtros |

## Orçamento de movimento

O `taste-skill` é o gate, e o checker dele define o que é permitido. Regras aplicadas:

- `scroll-reveal` é FAIL abaixo da primeira tela → **nenhuma seção revela ao rolar**; conteúdo aparece em repouso. A entrada animada fica só no hero.
- `hover-move`: tilt 3D é FAIL → cards elevam 2 px com zoom 1.02–1.03 na imagem, sem rotação.
- `loop-pause`: movimento autônomo por mais de 5 s exige botão de pausa → o fundo reage **apenas ao ponteiro** (sem deriva própria) e o terminal escreve uma vez ao entrar na viewport, sem loop.
- `progress-bar` é WARN e as regras da casa não têm barra → **removida**.
- Contador de stats **não entra**: não existe bloco numérico hoje, e criar um quebraria a paridade de texto.
- Toda duração/easing vem dos tokens; zero `ms`/`s` hardcoded.

## Contato (decisão do cliente)

O formulário sai. Hoje ele promete envio, mostra sucesso falso e abre `mailto:` sem destinatário — e não há e-mail em lugar nenhum do site. Por decisão do cliente, **não haverá envio de e-mail nesta versão**.

A seção vira o fechamento da página: um CTA dominante para o LinkedIn, GitHub como ação secundária, e o bloco desenhado como peça própria para não cair no `text-only`. Nenhum serviço de formulário, nenhuma chave pública, nenhum endpoint.


## Conteúdo, SEO e acessibilidade

- **Paridade:** script compara o texto renderizado antes/depois (todas as 8 seções e 4 projetos); diferença = falha.
- **SEO:** manter title, description, OG, JSON-LD. Adicionar `robots.txt`, `sitemap.xml` e `canonical`. `og:image` fica fora de escopo (exigiria raster; ffmpeg ausente).
- **Acessibilidade:** skip link, landmarks, foco visível, `aria-*` nos filtros/acordeões, contraste AA em texto e ícones.

## Deploy e verificação

- GitHub Actions: `npm ci` → `npm run build` → Pages, com `base: '/Carlosh/'`.
- Verificação local: `npm run build`; `consistency.mjs dist/index.html --root dist --page software`; `gate.mjs`; screenshots em 1440/1024/768/390; smoke com `webapp-testing`.
- **Critérios de sucesso:** paridade de texto 100%; zero FAIL no checker; bundle inicial < 250 KB gzip; LCP < 2.5 s em build local; nenhuma animação sem guarda de reduced motion.

## Riscos

| Risco | Mitigação |
|---|---|
| Reescrita perder conteúdo | Script de paridade obrigatório antes do merge |
| Fundo reativo custar performance | Uma instância, sem deriva autônoma (só ponteiro), estático em telas pequenas e com reduced motion |
| Base path do Pages quebrar assets | Testar `npm run preview` com o mesmo `base` |
| Regras do taste-skill assumirem HTML puro | Kit em `public/assets`; checker contra `dist` |
| Bundle crescer por libs de efeito | Só as deps declaradas em `public/r` do componente usado |

## Decisões registradas

Tomadas com base no código do checker e no retorno do cliente, não em suposição:

1. O checker do `taste-skill` é o gate; em conflito, ele ganha sobre o design anterior.
2. Sem revelações no scroll e sem tilt 3D; hover = lift 2 px + zoom 1.02.
3. Fundo só reage ao ponteiro; terminal escreve uma vez; sem loop autônomo.
4. Barra de progresso removida; back-to-top e scroll-spy permanecem.
5. Contador de stats não entra; nenhum bloco numérico novo (paridade de texto).
6. Formulário e envio de e-mail removidos; Contato = LinkedIn + GitHub.
7. Os 40 SVGs inline são conteúdo e serão portados 1:1 como componentes.
8. Projetos ocupa 2 telas; as demais seções, 1.

## O que fica para o plano

Ordem das tarefas, arquivos por tarefa, commits e pontos de verificação — a serem definidos em `writing-plans` após aprovação.
