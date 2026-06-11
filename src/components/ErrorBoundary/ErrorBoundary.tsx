import { Component, ReactNode } from 'react';
import { Button } from '@components';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  handleRefresh = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-red-100 px-4'>
          <div className='text-center max-w-md'>
            <div className='mb-6'>
              <h1 className='text-4xl font-bold text-red-600 mb-2'>Oops!</h1>
              <p className='text-gray-700 text-lg'>Something went wrong</p>
            </div>

            <p className='text-gray-600 mb-6'>
              An unexpected error occurred. Please try refreshing the page.
            </p>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className='mb-6 text-left'>
                <summary className='cursor-pointer text-sm text-gray-600 hover:text-gray-800 font-medium mb-2'>
                  Error Details (Dev Mode)
                </summary>
                <div className='bg-gray-900 text-green-400 p-4 rounded text-xs overflow-auto max-h-48'>
                  <p className='text-red-400 font-bold mb-2'>Message:</p>
                  <p className='mb-4'>{this.state.error.message}</p>
                  {this.state.error.stack && (
                    <>
                      <p className='text-red-400 font-bold mb-2'>Stack Trace:</p>
                      <pre className='whitespace-pre-wrap'>{this.state.error.stack}</pre>
                    </>
                  )}
                </div>
              </details>
            )}

            <Button label='Refresh Page' onClick={this.handleRefresh} />
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;