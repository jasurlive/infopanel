import { Component, type ReactNode } from "react";

const RETRY_MS = 30_000;

type Props = {
  children: ReactNode;
  // what to show instead of the broken part. default: a full-page "something went wrong"
  fallback?: ReactNode;
  // after RETRY_MS: true reloads the page (page level), false re-renders the children (zone level).
  // a kiosk screen has nobody to press a button, so it always tries again by itself
  reload?: boolean;
};

// catches render errors (and failed lazy imports) below it,
// so one broken component doesn't turn the whole screen white
export default class ErrorBoundary extends Component<Props, { error: Error | null }> {
  state = { error: null as Error | null };
  private timer: ReturnType<typeof setTimeout> | undefined;

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error(error); // send to Sentry etc. here if you use one
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (this.props.reload ?? true) location.reload();
      else this.setState({ error: null });
    }, RETRY_MS);
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;

    return (
      <div className="page-container page-center">
        <h1 className="page-title">Something went wrong</h1>
        <p className="page-text">{this.state.error.message}</p>
        <p className="page-text">The page reloads in 30 seconds.</p>
        <button
          type="button"
          className="page-button"
          onClick={() => location.reload()}
        >
          Reload
        </button>
      </div>
    );
  }
}
