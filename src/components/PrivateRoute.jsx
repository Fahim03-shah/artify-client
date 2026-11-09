import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

/**
 * Guards a page that needs a signed in user. While Firebase is still restoring the
 * saved session we show a spinner instead of redirecting, so reloading a private
 * page never bounces a logged in person to the login screen.
 */
export default function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner label="Checking your session…" page />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  return children;
}
