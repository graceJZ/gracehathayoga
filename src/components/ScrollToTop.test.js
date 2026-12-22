import { fireEvent, render, screen } from '@testing-library/react';
import { Link, MemoryRouter } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';

const top = { top: 0, left: 0, behavior: 'instant' };

beforeEach(() => {
  window.scrollTo = jest.fn();
  render(
    <MemoryRouter>
      <ScrollToTop />
      <Link to="/yoga/upa-yoga">Practice</Link>
      <Link to="/#offerings">Section</Link>
    </MemoryRouter>
  );
  window.scrollTo.mockClear();
});

test('a new page jumps straight to the top', () => {
  fireEvent.click(screen.getByText('Practice'));
  expect(window.scrollTo).toHaveBeenCalledWith(top);
});

test('section links keep their own scrolling', () => {
  fireEvent.click(screen.getByText('Section'));
  expect(window.scrollTo).not.toHaveBeenCalled();
});
