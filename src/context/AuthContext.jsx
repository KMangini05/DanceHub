import { createContext, useContext, useState, useEffect } from "react";
import { loginUser, registerUser, isTokenExpired } from "../services/authService";

//Create authentication context
const AuthContext = createContext(null);

//Custom hook to access authentication context
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}

// Authentication provider
export function AuthProvider({ children }) {
    
    //Restore user's session after refreshing
    const [user, setUser] = useState(() => {
        try {
            const savedUser = sessionStorage.getItem("dancehub-auth");

            if (!savedUser) return null;

            const userData = JSON.parse(savedUser);

            //Do not restore an expired session
            if (isTokenExpired(userData.token)) {
                return null;
            }

            return userData;
        }   catch {
            return null;
        }
    });

    //Check if user is authenticated
    const isAuthenticated =
        user !==null && !isTokenExpired(user.token);

    // Registration function
    const register = async (username, password) => {
        return await registerUser(username, password);
    };

    //Login function
    const login = async (username, password) => {
        const userData = await loginUser(username, password);

        setUser(userData);

        return userData;
    };

    //Logout function
    const logout = () => {
        setUser(null);
        sessionStorage.removeItem("dancehub-auth");
    };

    //Check if user has a specific role
    const hasRole = (role) => {
        return isAuthenticated && user?.role === role;
    };

    // Save authentication state to sessionStorage
    useEffect(() => {
        if (user && !isTokenExpired(user.token)) {
            sessionStorage.setItem(
                "dancehub-auth",
                JSON.stringify(user)
            );
        } else {
            sessionStorage.removeItem("dancehub-auth");
        }
    }, [user]);

    // Automatically log out when the token expires
    useEffect(() => {
        if (!user) return;

        const interval = setInterval(() => {
            if (isTokenExpired(user.token)) {
                setUser(null);
                sessionStorage.removeItem("dancehub-auth");
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [user]);

    // Make authentication functionality available
    const value = {
        user,
        isAuthenticated,
        register,
        login,
        logout,
        hasRole
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}