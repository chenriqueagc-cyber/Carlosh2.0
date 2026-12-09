import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { Hero } from './Hero';

it('mostra o nome completo, dois CTAs e os três comandos do terminal', () => {
  render(<Hero />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    'Carlos Henrique Aguiar Caldas',
  );
  expect(screen.getAllByRole('link', { name: /trajetória|contato/i })).toHaveLength(2);
  expect(screen.getAllByTestId('terminal-command')).toHaveLength(3);
});

it('com reduced motion mostra o nome inteiro sem animar', () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
  render(<Hero />);
  expect(screen.getByText('Carlos Henrique')).toBeVisible();
  expect(screen.getByText('Aguiar Caldas')).toBeVisible();
});