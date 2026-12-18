import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve([]) }));
});

test('renders the Grace Hatha Yoga home page', () => {
  render(<App />);
  expect(screen.getAllByText(/Grace Hatha Yoga/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { name: /upcoming classes/i })).toBeInTheDocument();
});
