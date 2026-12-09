import { render, screen } from '@testing-library/react';
import { Contact } from './Contact';

it('não tem formulário e oferece as duas ações de contato', () => {
  const { container } = render(<Contact />);
  expect(container.querySelector('form')).toBeNull();
  expect(screen.getAllByRole('link')).toHaveLength(2);
  expect(screen.getByRole('link', { name: /LinkedIn Profissional/ })).toHaveAttribute(
    'href',
    expect.stringContaining('linkedin.com'),
  );
  expect(screen.getByRole('link', { name: /Repositórios de Código/ })).toHaveAttribute(
    'href',
    expect.stringContaining('github.com'),
  );
});

it('mostra localização e disponibilidade', () => {
  render(<Contact />);
  expect(screen.getByText(/Parnaíba \(PI\) \/ Maranhão/)).toBeInTheDocument();
});
