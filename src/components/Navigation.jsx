import { NavLink, useNavigate, } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navigation() {
    const { user, isAuthenticated, logout, hasRole } = useAuth();
    const navigate = useNavigate();

    //Log out and redirect to the Login page
    const handleLogout = () => {
        logout();
        navigate("/login", { replace:true });
    };

    return (
        <nav className="navigation">

            {isAuthenticated ? (
                <>
                    <NavLink to="/">Dashboard</NavLink>

                    <NavLink to="/schedule">Schedule</NavLink>

                    <NavLink to="/choreography">Choreography</NavLink>

                    <NavLink to="/team">Team</NavLink>

                    {/* Only diplay Coach Management to coaches */}
                    {hasRole("coach") && (
                        <NavLink to="/coach/management">
                            Coach Management
                        </NavLink>
                    )}

                    {/* Display current user information */}
                    <span className="nav-user">
                        {user.username} ({user.role})
                    </span>

                    {/* Logout button */}
                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Log Out
                    </button>
                </>
            ) : (
                <>
                    <NavLink to="/login">Log In</NavLink>

                    <NavLink to="/register">Register</NavLink>
                </>
            )}

        </nav>
    );
}

export default Navigation;