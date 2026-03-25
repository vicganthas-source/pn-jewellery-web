import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('3D Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center p-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <div className="text-center">
            <span className="text-4xl mb-4 block">✨</span>
            <p className="font-accent text-sm text-gray-500 max-w-[200px]">
              Unable to load 3D preview. Please refresh or check your connection.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
