import { useRouteError, Link } from 'react-router-dom';
import Button from './Button';

function ErrorBoundary() {
  const error = useRouteError();
  console.error(error);

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Something went wrong!</h1>
      <p style={{ marginBottom: '2rem' }}>
        {error.status === 404 ? "We couldn't find the page you're looking for." : "An unexpected error occurred."}
      </p>
      <Button to="/">Back to Dashboard</Button>
    </div>
  );
}

export default ErrorBoundary;
