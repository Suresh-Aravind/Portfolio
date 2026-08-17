import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught an error:', error, info)
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex min-h-[200px] items-center justify-center rounded-2xl border border-ink-muted/15 bg-canvas-panel/40 p-8 text-center text-sm text-ink-muted">
            Something did not render correctly here. The rest of the page is unaffected.
          </div>
        )
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
