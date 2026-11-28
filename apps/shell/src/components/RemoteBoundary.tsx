import { Component, Suspense, type ErrorInfo, type ReactNode } from 'react';
import { Button, EmptyState, Spinner } from '@store/shared';

interface BoundaryProps {
  name: string;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class RemoteErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[shell] "${this.props.name}" failed to load`, error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div role="alert">
        <EmptyState
          title={`${this.props.name} is unavailable`}
          description="This section couldn't be loaded. Please try again in a moment."
          action={<Button onClick={() => window.location.reload()}>Reload page</Button>}
        />
      </div>
    );
  }
}

export function RemoteBoundary({ name, children }: BoundaryProps) {
  return (
    // key={name}: a failure in one remote must not carry over when navigating to another.
    <RemoteErrorBoundary key={name} name={name}>
      <Suspense
        fallback={
          <div className="flex justify-center py-16">
            <Spinner size="lg" label={`Loading ${name}`} className="text-brand-600" />
          </div>
        }
      >
        {children}
      </Suspense>
    </RemoteErrorBoundary>
  );
}
