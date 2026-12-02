import { Component, type ReactNode } from 'react';

/** Keeps a WebGL failure from breaking the page; renders the static fallback instead. */
export class SceneErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.warn('[Potatopia] 3D scene failed, showing fallback.', err);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
