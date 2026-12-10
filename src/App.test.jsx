import React from 'react';
import { it, expect, afterEach } from 'vitest';
import { render, screen, within, fireEvent, cleanup } from '@testing-library/react';
import App from './App';

afterEach(cleanup);

it('renders without crashing', () => {
  const { unmount } = render(<App />);
  unmount();
});

it('har sideoverskrift og merket søkefelt', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /knausgårds bøker/i })).toBeTruthy();
  expect(screen.getByLabelText('Søk på bok')).toBeTruthy();
});

it('bok kan legges til, åpnes og slettes med knapper som har navn', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Legg Ute av verden til i biblioteket' }));
  expect(screen.getByRole('status').textContent).toContain('Ute av verden er lagt til i biblioteket');

  const toggle = screen.getByRole('button', { name: /mitt bibliotek, 1 bok/i });
  expect(toggle.getAttribute('aria-expanded')).toBe('false');
  fireEvent.click(toggle);

  const dialog = screen.getByRole('dialog', { name: 'Mitt bibliotek' });
  expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: 'Lukk biblioteket' }));

  fireEvent.click(within(dialog).getByRole('button', { name: 'Slett Ute av verden fra biblioteket' }));
  expect(screen.getByRole('status').textContent).toContain('Du har 0 bøker i biblioteket');
});

it('søk melder antall treff', () => {
  render(<App />);
  fireEvent.input(screen.getByLabelText('Søk på bok'), { target: { value: 'om h' } });
  expect(screen.getAllByRole('listitem')).toHaveLength(1);
  expect(screen.getByRole('status').textContent).toBe('1 bok funnet');
});
