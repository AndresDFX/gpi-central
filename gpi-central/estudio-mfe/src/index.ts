import * as React from 'react';
import { createRoot, Root } from 'react-dom/client';
import App from './app/app';

let root: Root | null = null;

export function mount(el: HTMLElement): void {
  root = createRoot(el);
  root.render(
    React.createElement(
      React.StrictMode,
      null,
      React.createElement(App)
    )
  );
}

export function unmount(): void {
  if (root) {
    root.unmount();
    root = null;
  }
}

if (typeof window !== 'undefined') {
  const id = 'gpi-central-estudio-mfe';

  if (document.getElementById(id)) {
    mount(document.getElementById(id) as HTMLElement);
  }
}

export default { mount, unmount };
