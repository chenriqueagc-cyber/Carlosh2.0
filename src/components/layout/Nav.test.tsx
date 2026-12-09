import { render, screen, within } from '@testing-library/react';
import { Layout } from './Layout';

it('o primeiro foco é o skip link', () => {
  const { container } = render(
    <Layout>
      <main id="conteudo" />
    </Layout>,
  );
  const first = container.querySelector('a, button');
  expect(first).toHaveAttribute('href', '#conteudo');
});

it('a nav tem as 8 âncoras na ordem do documento', () => {
  render(
    <Layout>
      <main id="conteudo" />
    </Layout>,
  );
  const nav = screen.getByRole('navigation', { name: /principal/i });
  const hrefs = within(nav)
    .getAllByRole('link')
    .map((a) => a.getAttribute('href'));
  expect(hrefs).toEqual([
    '#hero',
    '#sobre',
    '#formacao',
    '#competencias',
    '#experiencia',
    '#projetos',
    '#certificacoes',
    '#contato',
  ]);
});

it('tem botão de voltar ao topo', () => {
  render(
    <Layout>
      <main id="conteudo" />
    </Layout>,
  );
  expect(screen.getByRole('button', { name: /voltar ao topo/i })).toBeInTheDocument();
});
