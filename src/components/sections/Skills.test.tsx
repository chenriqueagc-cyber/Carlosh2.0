import { render, screen } from '@testing-library/react';
import { Skills } from './Skills';
import { Experience } from './Experience';

it('renderiza 3 grupos com 12 skills', () => {
  render(<Skills />);
  expect(screen.getAllByTestId('skill-item')).toHaveLength(12);
  expect(screen.getAllByTestId('skill-group')).toHaveLength(3);
});

it('renderiza as 3 experiências com períodos', () => {
  render(<Experience />);
  expect(screen.getAllByTestId('timeline-item')).toHaveLength(3);
  expect(screen.getByText('UFDPar • Período Atual')).toBeInTheDocument();
});
