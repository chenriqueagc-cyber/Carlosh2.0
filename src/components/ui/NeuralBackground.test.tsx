import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { NeuralBackground } from './NeuralBackground';

it('com reduced motion desenha um frame estático', () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );

  render(<NeuralBackground />);
  expect(screen.getByTestId('neural-canvas')).toHaveAttribute('data-static', 'true');
});

it('registra pointermove quando animado', () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
  const addSpy = vi.spyOn(window, 'addEventListener');
  render(<NeuralBackground />);
  expect(addSpy).toHaveBeenCalledWith('pointermove', expect.any(Function), expect.anything());
  addSpy.mockRestore();
});

it('desativa a reação ao ponteiro quando a preferência muda com a página aberta', () => {
  const preference = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal('matchMedia', () => preference);
  const remove = vi.spyOn(window, 'removeEventListener');
  render(<NeuralBackground />);
  preference.matches = true;
  preference.dispatchEvent(new Event('change'));
  expect(screen.getByTestId('neural-canvas')).toHaveAttribute('data-static', 'true');
  expect(remove).toHaveBeenCalledWith('pointermove', expect.any(Function));
  remove.mockRestore();
});
