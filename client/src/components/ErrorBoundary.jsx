import React from 'react';
import { RefreshCw, ShieldAlert, Home } from 'lucide-react';
import { Button } from './Button';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected application error occurred.'
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Refrain UI ErrorBoundary caught error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans text-indigo-950">
          <div className="max-w-md w-full bg-white border border-slate-100 rounded-3xl shadow-xl p-8 text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <ShieldAlert size={28} />
            </div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              Take a breath — something hiccuped
            </h1>
            <p className="text-xs text-slate-500 leading-relaxed">
              We hit a temporary visual snag while rendering this view. Your recovery data and account progress remain safely stored.
            </p>
            <div className="w-full p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] font-mono text-slate-500 break-words">
              {this.state.errorMessage}
            </div>
            <div className="flex items-center gap-3 w-full pt-2">
              <Button
                onClick={this.handleGoHome}
                variant="outline"
                size="sm"
                className="flex-1 rounded-xl flex items-center justify-center gap-1.5"
              >
                <Home size={14} />
                Home
              </Button>
              <Button
                onClick={this.handleReload}
                size="sm"
                className="flex-1 rounded-xl flex items-center justify-center gap-1.5"
              >
                <RefreshCw size={14} />
                Reload App
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
