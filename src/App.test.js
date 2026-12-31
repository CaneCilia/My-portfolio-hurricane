import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { PROJECTS } from './data/portfolio';

beforeAll(() => {
  window.matchMedia = query => ({
    matches: query.includes('reduced-motion'),
    addEventListener() {},
    removeEventListener() {},
  });
  window.ResizeObserver = window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
  window.fetch = jest.fn().mockRejectedValue(new Error('Offline'));
});

afterEach(() => window.history.replaceState(null, '', '/'));

test('introduces the developer and links directly to four featured projects', async () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Kanishkar R', level: 1 })).toBeVisible();
  expect(screen.getByText('Explore my work')).toHaveAttribute('href', '#projects');
  expect(screen.getAllByLabelText(/^Open case study:/)).toHaveLength(4);
  expect(await screen.findByText(/Some counts could not refresh/)).toBeInTheDocument();
  expect(screen.getByText('Get In Touch')).toHaveAttribute('href', '#contact');
});

test('archive and terminal agree on all projects and mobile filters work', () => {
  window.history.replaceState(null, '', '/#more-projects');
  render(<App />);
  expect(PROJECTS).toHaveLength(10);
  for (const project of PROJECTS) {
    expect(screen.getByLabelText(project.title + ' repository').href).toMatch(/^https:\/\/github.com\/CaneCilia\//);
  }
  fireEvent.click(screen.getByText('Mobile', { selector: 'button' }));
  expect(screen.getAllByLabelText(/^Open case study:/)).toHaveLength(3);
});

test('a shared case opens directly and Escape restores the archive', () => {
  window.history.replaceState(null, '', '/#more-projects/dayframe');
  render(<App />);
  expect(screen.getByRole('dialog', { name: 'DayFrame' })).toBeInTheDocument();
  expect(screen.getByLabelText('Close case study')).toHaveFocus();
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(window.location.hash).toBe('#more-projects');
  expect(screen.getByLabelText('Open case study: DayFrame')).toHaveFocus();
});
