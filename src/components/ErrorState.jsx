export default function ErrorState({ message, onRetry }) {
  return <div className="status-state error-state"><div className="status-icon">!</div><h2>Something went wrong</h2><p>{message || "We couldn't load the products right now."}</p>{onRetry && <button className="button button-dark" onClick={onRetry}>Try again</button>}</div>;
}