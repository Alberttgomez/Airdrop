import { Component, type ErrorInfo, type ReactNode } from 'react';

interface RouteErrorBoundaryProps {
  children: ReactNode;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
}

/**
 * Catches route render or chunk errors inside the main content area so Navbar
 * and LiveTickerBar stay visible and #root can never unmount into a black screen.
 */
export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[Dropty RouteErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto min-h-[75vh] max-w-[960px] px-5 py-16 text-center sm:px-8">
          <div className="t-card mx-auto max-w-lg space-y-4 rounded-2xl p-8">
            <span className="t-eyebrow-lime">CONNECTION INTERRUPTED</span>
            <h1 className="font-display text-2xl font-medium text-white">
              Unable to finish loading this page
            </h1>
            <p className="text-sm leading-relaxed text-[#d8dad6]">
              Your network connection dropped or a newer site update was just deployed. Reload to
              open the latest version immediately.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false })}
                className="min-h-[44px] rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-white hover:border-[#d3f372]"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="min-h-[44px] rounded-full bg-[#d3f372] px-6 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a]"
              >
                Reload Page
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
