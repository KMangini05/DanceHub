import "../styles/Auth.css"

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Check for empty fields
        if (!username.trim() || !password || !confirmPassword) {
            setError("please complete all fields.");
            return;
        }

        //Validate password length
        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        // Chack that passwords match
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            // Register the new account
            await register(username, password);

            // Redirect to login after successful registreation
            navigate("/login", {
                state: {
                    message: "Account created successfully! Please log in."
                }
            });
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main className="page-content auth-page">
            <div className="auth-card">
                <h2>Create an Account</h2>

                <p>Join DanceHub and stay connected with your team!</p>

                {error && (
                    <p className="auth-error" role="alert">
                        {error}
                    </p>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>

                    <label htmlFor="register-username">Username</label>
                    <input
                        id="register-username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                        autoComplete="username"
                        maxLength={20}
                        required
                    />

                    <label htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a password"
                        autoComplete="new=password"
                        required
                    />

                    <label htmlFor="confirm-password">
                        Confirm Password
                    </label>
                    <input
                        id="confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        required
                    />

                    <button type="submit" className="auth-button">
                        Create Account
                    </button>

                </form>

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Log In</Link>
                </p>

                <p className="auth-notice">
                    Demo application. Please use fictional credentials.
                </p>
            </div>
        </main>
    );
}

export default Register;