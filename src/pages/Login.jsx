import "../styles/Auth.css"

import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const {login} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    //Retrieve registration success message
    const successMessage = location.state?.message;

    // Retrieve page the user originally tried to access
    const from = location.state?.from || "/";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        //Validate required fields
        if (!username.trim() || !password) {
            setError("Please enter both username and password.");
            return;
        }

        try {
            // Authenticate the user
            await login(username, password);

            //Redirect after successful login
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main className="page-content auth-page">
            <div className="auth-card">
                <h2>Welcome Back!</h2>

                <p>Log in to stay connected with your dance team.</p>

                {successMessage && (
                    <p className="auth-success" role="status">
                        {successMessage}
                    </p>
                )}

                {error && (
                    <p className="auth-error" role="alert">
                        {error}
                    </p>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>

                    <label htmlFor="login-username">Username</label>
                    <input
                        id="login-username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                        autoComplete="username"
                        required
                    />

                    <label htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />

                    <button type="submit" className="auth-button">
                        Log In
                    </button>

                </form>

                <p className="auth-switch">
                    Don't have an account?{" "}
                    <Link to="/register">Create an Account</Link>
                </p>

                <div className="demo-credentials">
                    <h3>Demo Accounts</h3>

                    <p><strong>Dancer Account</strong></p>
                    <p>Username: dancer</p>
                    <p>Password: Dancer123!</p>

                    <p><strong>Coach Account</strong></p>
                    <p>Username: coach</p>
                    <p>Password: Coach123!</p>
                </div>

                <p className="auth-notice">
                    Demo application. Please use fictional credentials.
                </p>
            </div>
        </main>
    );
}

export default Login;