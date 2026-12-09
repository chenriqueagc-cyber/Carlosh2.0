import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Projects } from './Projects';

it('mostra os 4 projetos e filtra por categoria', async () => {
  render(<Projects />);
  expect(screen.getAllByTestId('project-card')).toHaveLength(4);

  await userEvent.click(screen.getByRole('button', { name: 'Inteligência Artificial' }));
  expect(screen.getAllByTestId('project-card')).toHaveLength(2);
  expect(screen.getByRole('button', { name: 'Inteligência Artificial' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  await userEvent.click(screen.getByRole('button', { name: 'Todos' }));
  expect(screen.getAllByTestId('project-card')).toHaveLength(4);
});

it('filtra pelo teclado', async () => {
  render(<Projects />);
  const button = screen.getByRole('button', { name: 'Infraestrutura & Shell' });
  button.focus();
  await userEvent.keyboard('{Enter}');
  expect(screen.getAllByTestId('project-card')).toHaveLength(1);
});
