import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, requiredRole }) {
    const { isAuthenticated, hasRole } = useAuth();
    const location = useLocation();

    // Redirect unauthenticated users to the Login page
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location.pathname }}
                replace
            />
        );
    }

    //Check whether the use has the required role
    if(requiredRole && !hasRole(requiredRole)) {
        return <Navigate to="/" replace />;
    }

    //Display the protected page if access is allowed
    return children;
}

export default ProtectedRoute;