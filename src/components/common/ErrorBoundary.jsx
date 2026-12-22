import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) console.error("Component rendering failed", error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (this.props.fallback) return this.props.fallback;
    return (
      <section role="alert" className="mx-auto max-w-[900px] p-8 text-ink">
        <h2>Something went wrong</h2>
        <p>This part of the website is temporarily unavailable.</p>
        <div className="flex flex-wrap gap-4">
          <a className="text-blue underline" href="/">Return to homepage</a>
          <button className="text-blue underline" type="button" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </section>
    );
  }
}
