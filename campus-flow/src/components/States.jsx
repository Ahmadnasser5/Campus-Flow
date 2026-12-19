export const Loading = () => (
  <div className="state" role="status" aria-live="polite"><div className="spinner" /><p>Loading your data…</p></div>
);
export const ErrorState = ({ message, onRetry, children }) => (
  <div className="state error-state" role="alert">
    <p>{message}</p>
    {onRetry && <button className="btn" onClick={onRetry}>Try again</button>}
    {children}
  </div>
);
export const Empty = ({ text, children }) => <div className="state empty"><p>{text}</p>{children}</div>;
