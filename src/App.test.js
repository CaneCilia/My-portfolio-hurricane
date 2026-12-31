import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import Skills from './components/Skills';
import { allProjects } from './data/projects';
import { PROJECTS, SKILLS } from './data/portfolio';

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

test('skill groups disclose tools and link to existing case studies', () => {
  render(<Skills />);
  const browser = within(screen.getByRole('region', { name: 'My Skills' }));
  const buttons = browser.getAllByRole('button');
  expect(buttons).toHaveLength(SKILLS.length);
  for (const [index, skill] of SKILLS.entries()) {
    const button = buttons[index];
    if (index) fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(browser.getAllByRole('region')).toHaveLength(1);
    expect(browser.getByRole('region')).toHaveAccessibleName(skill.group);
    for (const tool of skill.items) expect(screen.getByText(tool)).toBeVisible();
    for (const [id, label] of skill.examples) {
      expect(allProjects.some(project => project.id === id)).toBe(true);
      expect(screen.getByText(label)).toHaveAttribute('href', '#more-projects/' + id);
    }
  }
  fireEvent.click(buttons[buttons.length - 1]);
  expect(browser.queryByRole('region')).toBeNull();
});
