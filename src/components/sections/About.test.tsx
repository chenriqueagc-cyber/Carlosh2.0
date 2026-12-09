import { render, screen } from '@testing-library/react';
import { About } from './About';
import { Education } from './Education';

it('renderiza os 2 destaques e os 3 pilares do sobre', () => {
  render(<About />);
  expect(screen.getAllByTestId('about-highlight')).toHaveLength(2);
  expect(screen.getAllByTestId('about-pillar')).toHaveLength(3);
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
    'Trajetória orientada à inovação',
  );
});

it('renderiza as 2 formações', () => {
  render(<Education />);
  expect(screen.getAllByTestId('education-card')).toHaveLength(2);
  expect(screen.getByText('Bacharelado em Inteligência Artificial')).toBeInTheDocument();
  expect(screen.getByText('Técnico em Informática')).toBeInTheDocument();
});
