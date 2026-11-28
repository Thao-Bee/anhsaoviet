import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Đã xảy ra lỗi không mong muốn.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f8f5ef] flex items-center justify-center p-6 text-stone-900">
          <div className="max-w-lg w-full bg-white border border-stone-300 rounded-[4px] p-6 sm:p-8 shadow-sm text-center">
            <p className="text-[15px] uppercase tracking-[0.16em] text-[#8f7546] font-semibold">
              Đội Văn hóa Ánh Sao Việt
            </p>
            <h1 className="mt-2 font-serif text-2xl font-semibold text-stone-900">
              Không thể tải dữ liệu lúc này
            </h1>
            <p className="mt-3 text-[15px] text-stone-600 leading-relaxed break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors cursor-pointer"
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
