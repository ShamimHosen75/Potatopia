import type { Flavor } from '../types/index.ts';

/** Apply the active flavor theme as CSS custom properties on the root element. */
export const applyFlavorTheme = (flavor: Flavor, el: HTMLElement = document.documentElement) => {
  el.style.setProperty('--flavor-bg', flavor.theme.bg);
  el.style.setProperty('--flavor-bg2', flavor.theme.bg2);
  el.style.setProperty('--flavor-accent', flavor.theme.accent);
  el.style.setProperty('--flavor-text', flavor.theme.text);
  el.style.setProperty('--flavor-muted', flavor.theme.muted);
};
