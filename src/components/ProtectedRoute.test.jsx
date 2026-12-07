import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "../context/AuthContext";

// Mock the authentication context
vi.mock("../context/AuthContext", () => ({
    useAuth: vi.fn()
}));

// Simulate different authentication states
function mockUser(role = null) {
    useAuth.mockReturnValue({
        user: role ? { username: "testuser", role } : null,
        isAuthenticated: role !== null,
        hasRole: (requiredRole) => role === requiredRole
    });
}

// Render the protected routes
function renderProtectedRoute(path) {
    return render(
        <MemoryRouter initialEntries={[path]}>
            <Routes>
                <Route
                    path="/"
                    element={<h2>Dashboard Page</h2>}
                />

                <Route
                    path="/login"
                    element={<h2>Login Page</h2>}
                />

                <Route
                    path="/schedule"
                    element={
                        <ProtectedRoute>
                            <h2>Schedule Page</h2>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/coach/management"
                    element={
                        <ProtectedRoute requiredRole="coach">
                            <h2>Coach Management Page</h2>
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </MemoryRouter>
    );
}

describe("Protected Routes", () => {

    beforeEach(() => {
        vi.resetAllMocks();
    });

    // Test unauthenticated access
    it("redirects logged-out users to login", () => {
        mockUser();

        renderProtectedRoute("/schedule");

        expect(
            screen.getByText("Login Page")
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Schedule Page")
        ).not.toBeInTheDocument();
    });

    // Test authenticated dancer access
    it("allows dancers to access protected team pages", () => {
        mockUser("dancer");

        renderProtectedRoute("/schedule");

        expect(
            screen.getByText("Schedule Page")
        ).toBeInTheDocument();
    });

    // Test authenticated coach access
    it("allows coaches to access protected team pages", () => {
        mockUser("coach");

        renderProtectedRoute("/schedule");

        expect(
            screen.getByText("Schedule Page")
        ).toBeInTheDocument();
    });

    // Test unauthorized dancer access
    it("prevents dancers from accessing coach management", () => {
        mockUser("dancer");

        renderProtectedRoute("/coach/management");

        expect(
            screen.getByText("Dashboard Page")
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Coach Management Page")
        ).not.toBeInTheDocument();
    });

    // Test authorized coach access
    it("allows coaches to access coach management", () => {
        mockUser("coach");

        renderProtectedRoute("/coach/management");

        expect(
            screen.getByText("Coach Management Page")
        ).toBeInTheDocument();
    });

    // Test logged-out access to coach management
    it("redirects logged-out users away from coach management", () => {
        mockUser();

        renderProtectedRoute("/coach/management");

        expect(
            screen.getByText("Login Page")
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Coach Management Page")
        ).not.toBeInTheDocument();
    });
});