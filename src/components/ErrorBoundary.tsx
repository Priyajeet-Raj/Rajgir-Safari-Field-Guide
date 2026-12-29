import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(): void {
    // Intentionally silent in production UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F4EC] text-[#252B27] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#FBF9F4] border border-[#E7DFCE] p-7 text-center space-y-4">
            <h1 className="font-editorial text-2xl font-semibold text-[#102B25]">
              Something went wrong
            </h1>
            <p className="text-sm leading-relaxed text-[#252B27]/80">
              An unexpected display issue occurred. Your saved Digital Safari Passport remains safe on this device.
            </p>
            <p className="text-xs leading-relaxed text-[#252B27]/70">
              एक अप्रत्याशित त्रुटि आई है। आपका डिजिटल सफ़ारी पासपोर्ट इस डिवाइस पर सुरक्षित है।
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="mt-2 inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-xl bg-[#102B25] text-[#F6F4EC] text-sm font-semibold hover:bg-[#173D32] transition-colors cursor-pointer"
            >
              Return Home / होम पर लौटें
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
