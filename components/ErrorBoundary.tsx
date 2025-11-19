import React from 'react';

interface ErrorBoundaryProps {
    children: React.ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error?: Error;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error('Une erreur critique est survenue dans l\'interface.', error, info);
    }

    handleRetry = () => {
        this.setState({ hasError: false, error: undefined });
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-6">
                    <div className="max-w-xl bg-white rounded-3xl shadow-lg p-8 border border-emerald-100">
                        <h1 className="text-2xl font-bold text-emerald-900 mb-4">Un imprévu est survenu</h1>
                        <p className="text-slate-600 mb-6">
                            L'application n'a pas pu s'initialiser correctement. Rafraîchissez la page ou vérifiez vos paramètres
                            de navigateur (bloqueurs, stockage local, scripts) avant de réessayer.
                        </p>
                        <button
                            onClick={this.handleRetry}
                            className="px-6 py-3 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
                        >
                            Recharger la page
                        </button>
                        {this.state.error && (
                            <p className="mt-4 text-xs text-slate-400 break-words" role="status">
                                {this.state.error.message}
                            </p>
                        )}
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
