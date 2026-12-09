import * as s from './site';

it('preserva as contagens do conteúdo original', () => {
  expect(s.projects).toHaveLength(4);
  expect(s.skillGroups).toHaveLength(3);
  expect(s.skillGroups.flatMap((g) => g.items)).toHaveLength(12);
  expect(s.certifications).toHaveLength(3);
  expect(s.experience).toHaveLength(3);
  expect(s.education).toHaveLength(2);
  expect(s.about.highlights).toHaveLength(2);
  expect(s.about.pillars).toHaveLength(3);
  expect(s.nav).toHaveLength(8);
  expect(s.hero.terminal.commands).toHaveLength(3);
});

it('mantém os textos-âncora', () => {
  expect(s.projects.map((p) => p.title)).toContain(
    'Sistema de Chatbot Inteligente & Fine-Tuning',
  );
  expect(s.hero.nameLine2).toBe('Aguiar Caldas');
  expect(s.skillGroups[0].items.map((i) => i.name)).toEqual([
    'Python',
    'Java',
    'JavaScript',
    'Shell Script / Bash',
  ]);
  expect(s.education[0].degree).toBe('Bacharelado em Inteligência Artificial');
  expect(s.contact.primary.href).toContain('linkedin.com/in/carlos-henrique-aguiar-caldas');
});

it('categorias dos projetos batem com os filtros', () => {
  expect(s.projects.map((p) => p.category).sort()).toEqual(['ai', 'ai', 'dev', 'infra']);
});
