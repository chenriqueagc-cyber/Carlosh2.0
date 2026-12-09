import { render, screen } from '@testing-library/react';
import { Certifications } from './Certifications';

it('renderiza as 3 certificações com status, descrição e tags', () => {
  render(<Certifications />);

  expect(screen.getAllByRole('article')).toHaveLength(3);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();

  expect(screen.getByText('Fundamentos e Algoritmos de Machine Learning')).toBeInTheDocument();
  expect(screen.getByText('Administração de Redes & Sistemas Linux')).toBeInTheDocument();
  expect(
    screen.getByText('Desenvolvimento e Automação de Chatbots com IA'),
  ).toBeInTheDocument();

  expect(screen.getByText('UFDPar • Formação Acadêmica')).toBeInTheDocument();
  expect(screen.getAllByText('Concluído')).toHaveLength(2);
  expect(screen.getByText('Machine Learning')).toBeInTheDocument();
  expect(screen.getByText('Redes')).toBeInTheDocument();
});
