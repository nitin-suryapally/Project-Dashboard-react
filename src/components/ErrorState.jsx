

const ErrorState = ({ error, onRetry }) => (
  <div className="error-container">
    <div className="error-icon">⚠️</div>
    <h3 className="error-title">Error loading projects</h3>
    <p className="error-message">{error}</p>
    <button onClick={onRetry} className="retry-btn">
      🔄 Retry
    </button>
  </div>
)

export default ErrorState
