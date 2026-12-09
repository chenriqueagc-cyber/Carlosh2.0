import { render, screen } from '@testing-library/react';
import App from './App';

it('monta o shell com navegação principal', () => {
  render(<App />);
  expect(screen.getByRole('navigation', { name: /principal/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /pular para o conteúdo principal/i })).toBeInTheDocument();
});
