import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';

describe('App routing', () => {
  afterEach(() => cleanup());

  it('renders navigation links', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: /memory reactor/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /focus radar/i })).toBeInTheDocument();
  });

  it('renders a direct game route', () => {
    render(
      <MemoryRouter initialEntries={['/signal-control']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Signal Control' })).toBeInTheDocument();
  });
});
