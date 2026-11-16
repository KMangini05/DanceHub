import { NavLink } from "react-router-dom";

function Navigation() {
    return (
        <nav className="navigation">
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/schedule">Schedule</NavLink>
            <NavLink to="/choreography">Choreography</NavLink>
            <NavLink to="/team">Team</NavLink>
            <NavLink to="/coach/management">Coach</NavLink>
        </nav>
    );
}

export default Navigation;