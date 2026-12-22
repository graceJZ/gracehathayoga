import { fireEvent, render, screen } from '@testing-library/react';
import ContactForm from './ContactForm';
import siteConfig from '../siteConfig';

let now;

beforeEach(() => {
  now = 1000000;
  jest.spyOn(Date, 'now').mockImplementation(() => now);
  global.fetch = jest.fn(() => Promise.resolve({}));
});

afterEach(() => jest.restoreAllMocks());

const fillAndSend = async ({ afterMs, honeypot }) => {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'student@example.com' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } });
  if (honeypot) {
    fireEvent.change(screen.getByLabelText('Leave this field empty'), { target: { value: honeypot } });
  }
  now += afterMs;
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
  await screen.findByText('Thank you');
};

test('sends a real message', async () => {
  render(<ContactForm />);
  await fillAndSend({ afterMs: 3000 });
  expect(global.fetch).toHaveBeenCalledTimes(1);
  const [url, options] = global.fetch.mock.calls[0];
  expect(url).toBe(siteConfig.forms.contact.url);
  expect(options.body.get(siteConfig.forms.contact.entries.message)).toBe('Hello');
});

test('drops a message with the honeypot filled in', async () => {
  render(<ContactForm />);
  await fillAndSend({ afterMs: 10000, honeypot: 'spam' });
  expect(global.fetch).not.toHaveBeenCalled();
});

test('drops a message sent in under 3 seconds', async () => {
  render(<ContactForm />);
  await fillAndSend({ afterMs: 2999 });
  expect(global.fetch).not.toHaveBeenCalled();
});

test('restarts the timer for another message', async () => {
  render(<ContactForm />);
  await fillAndSend({ afterMs: 5000 });
  fireEvent.click(screen.getByRole('button', { name: 'Send another' }));
  await fillAndSend({ afterMs: 1000 });
  expect(global.fetch).toHaveBeenCalledTimes(1);
});
