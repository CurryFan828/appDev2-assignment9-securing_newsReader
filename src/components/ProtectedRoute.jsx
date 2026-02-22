import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // If loading, show a loading indicator or placeholder
  // if (isLoading) {
  //   return <div className="loading">Loading...</div>;
  // }

  // If not authenticated, redirect to login page
  if (!isAuthenticated) {
    // Save the location they tried to access
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // If authenticated, render the children (the protected component)
  return children;
}

export default ProtectedRoute;