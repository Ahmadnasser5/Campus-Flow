import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="state not-found">
      <p className="big-404">404</p>
      <h2>Page not found</h2>
      <p>The page you're looking for doesn't exist or was moved.</p>
      <Link className="btn" to="/">Go to dashboard</Link>
    </div>
  );
}
