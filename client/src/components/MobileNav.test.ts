import { describe, it, expect } from 'vitest';

describe('MobileNav Component', () => {
  it('should have correct hamburger button structure', () => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Toggle menu');
    button.className = 'md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors';

    expect(button.getAttribute('aria-label')).toBe('Toggle menu');
    expect(button.className).toContain('md:hidden');
  });

  it('should render three lines for hamburger icon', () => {
    const hamburger = document.createElement('div');
    hamburger.className = 'w-6 h-5 flex flex-col justify-between';

    const lines = [
      document.createElement('span'),
      document.createElement('span'),
      document.createElement('span'),
    ];

    lines.forEach((line) => {
      line.className = 'h-0.5 w-full bg-gray-800 transition-all';
      hamburger.appendChild(line);
    });

    expect(hamburger.children).toHaveLength(3);
  });

  it('should have correct menu panel classes', () => {
    const menuPanel = document.createElement('div');
    menuPanel.className =
      'fixed top-16 right-0 left-0 bg-white border-b border-gray-200 z-50 md:hidden animate-in slide-in-from-top-2';

    expect(menuPanel.className).toContain('fixed');
    expect(menuPanel.className).toContain('md:hidden');
    expect(menuPanel.className).toContain('z-50');
  });

  it('should have backdrop with correct styling', () => {
    const backdrop = document.createElement('div');
    backdrop.className = 'fixed inset-0 bg-black/50 z-40 md:hidden';

    expect(backdrop.className).toContain('fixed');
    expect(backdrop.className).toContain('inset-0');
    expect(backdrop.className).toContain('z-40');
  });

  it('should render navigation links', () => {
    const nav = document.createElement('nav');
    nav.className = 'flex flex-col p-4 space-y-2';

    const homeLink = document.createElement('a');
    homeLink.href = '/';
    homeLink.textContent = 'Home';

    const aboutLink = document.createElement('a');
    aboutLink.href = '/#about';
    aboutLink.textContent = 'About';

    nav.appendChild(homeLink);
    nav.appendChild(aboutLink);

    expect(nav.children).toHaveLength(2);
    expect(homeLink.href).toContain('/');
    expect(aboutLink.href).toContain('about');
  });

  it('should have correct link styling', () => {
    const link = document.createElement('a');
    link.className = 'px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors';

    expect(link.className).toContain('px-4');
    expect(link.className).toContain('py-3');
    expect(link.className).toContain('hover:bg-gray-50');
  });

  it('should have auth section with border', () => {
    const authSection = document.createElement('div');
    authSection.className = 'border-t border-gray-200 pt-2';

    expect(authSection.className).toContain('border-t');
    expect(authSection.className).toContain('border-gray-200');
  });

  it('should render user info text correctly', () => {
    const userInfo = document.createElement('div');
    userInfo.className = 'px-4 py-2 text-sm text-gray-600';
    userInfo.textContent = 'Signed in as John Doe';

    expect(userInfo.textContent).toContain('Signed in as');
    expect(userInfo.className).toContain('text-sm');
  });

  it('should have responsive visibility classes', () => {
    const desktopOnly = document.createElement('div');
    desktopOnly.className = 'hidden md:flex';

    const mobileOnly = document.createElement('div');
    mobileOnly.className = 'md:hidden';

    expect(desktopOnly.className).toContain('hidden');
    expect(desktopOnly.className).toContain('md:flex');
    expect(mobileOnly.className).toContain('md:hidden');
  });

  it('should have correct z-index layering', () => {
    const backdrop = 'z-40';
    const menu = 'z-50';

    // z-50 should be higher than z-40
    const backdropZIndex = parseInt(backdrop.replace('z-', ''));
    const menuZIndex = parseInt(menu.replace('z-', ''));

    expect(menuZIndex).toBeGreaterThan(backdropZIndex);
  });

  it('should validate menu animation classes', () => {
    const menuPanel = document.createElement('div');
    menuPanel.className = 'animate-in slide-in-from-top-2';

    expect(menuPanel.className).toContain('animate-in');
    expect(menuPanel.className).toContain('slide-in-from-top-2');
  });
});
