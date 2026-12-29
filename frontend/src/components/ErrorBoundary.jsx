import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-boundary-container" style={{
                    height: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px',
                    textAlign: 'center',
                    background: '#f8fafc',
                    fontFamily: 'sans-serif'
                }}>
                    <div style={{ fontSize: '80px', marginBottom: '20px' }}>🚜</div>
                    <h1 style={{ color: '#2e7d32', margin: '0 0 10px' }}>Something went wrong on the farm</h1>
                    <p style={{ color: '#64748b', maxWidth: '400px', lineHeight: '1.6' }}>
                        We encountered an unexpected error. Don't worry, your data is safe. Please try refreshing the app.
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        style={{
                            marginTop: '30px',
                            padding: '12px 24px',
                            background: '#2e7d32',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(46, 125, 50, 0.2)'
                        }}
                    >
                        Reload Cultiv8
                    </button>

                    {process.env.NODE_ENV === 'development' && (
                        <details style={{ marginTop: '20px', textAlign: 'left', background: '#fff', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                            <summary>Technical Details</summary>
                            <pre style={{ fontSize: '12px', color: '#e53e3e', overflow: 'auto' }}>
                                {this.state.error && this.state.error.toString()}
                            </pre>
                        </details>
                    )}
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
