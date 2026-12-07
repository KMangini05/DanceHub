import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import { useAuth } from "../context/AuthContext";

// Mock the authentication context
vi.mock("../context/AuthContext", () => ({
    useAuth: vi.fn()
}));

const mockLogin = vi.fn();

// Render the login page
function renderLogin(state = null) {
    return render(
        <MemoryRouter
            initialEntries={[{ pathname: "/login", state }]}
        >
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<h2>Dashboard Page</h2>} />
                <Route path="/schedule" element={<h2>Schedule Page</h2>} />
                <Route path="/register" element={<h2>Registration Page</h2>} />
            </Routes>
        </MemoryRouter>
    );
}

// Helper function to complete the login form
async function fillForm(user, username, password) {
    await user.type(
        screen.getByLabelText(/^username$/i),
        username
    );

    await user.type(
        screen.getByLabelText(/^password$/i),
        password
    );
}

describe("Login Page", () => {

    beforeEach(() => {
        vi.resetAllMocks();

        useAuth.mockReturnValue({
            login: mockLogin
        });
    });

    // Test that the login form displays
    it("displays the login form", () => {
        renderLogin();

        expect(
            screen.getByLabelText(/^username$/i)
        ).toBeInTheDocument();

        expect(
            screen.getByLabelText(/^password$/i)
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {
                name: /log in|login|sign in/i
            })
        ).toBeInTheDocument();
    });

    // Test successful login
    it("redirects to the dashboard after successful login", async () => {
        const user = userEvent.setup();

        mockLogin.mockResolvedValue({
            username: "dancer",
            role: "dancer"
        });

        renderLogin();

        await fillForm(user, "dancer", "Dancer123!");

        await user.click(screen.getByRole("button", {
            name: /log in|login|sign in/i
        }));

        expect(mockLogin).toHaveBeenCalledWith(
            "dancer",
            "Dancer123!"
        );

        expect(
            await screen.findByText("Dashboard Page")
        ).toBeInTheDocument();
    });

    // Test incorrect credentials
    it("displays an error when login fails", async () => {
        const user = userEvent.setup();

        mockLogin.mockRejectedValue(
            new Error("Invalid username or password.")
        );

        renderLogin();

        await fillForm(user, "dancer", "WrongPassword");

        await user.click(screen.getByRole("button", {
            name: /log in|login|sign in/i
        }));

        expect(
            await screen.findByRole("alert")
        ).toHaveTextContent("Invalid username or password.");
    });

    // Test successful registration feedback
    it("displays a registration success message", () => {
        renderLogin({
            message: "Account created successfully! Please log in."
        });

        expect(
            screen.getByRole("status")
        ).toHaveTextContent(
            "Account created successfully! Please log in."
        );
    });

    // Test redirecting to the originally requested page
    it("returns the user to their requested page after login", async () => {
        const user = userEvent.setup();

        mockLogin.mockResolvedValue({
            username: "dancer",
            role: "dancer"
        });

        renderLogin({
            from: "/schedule"
        });

        await fillForm(user, "dancer", "Dancer123!");

        await user.click(screen.getByRole("button", {
            name: /log in|login|sign in/i
        }));

        expect(
            await screen.findByText("Schedule Page")
        ).toBeInTheDocument();
    });

    // Test empty form submission
    it("prevents login when required fields are empty", async () => {
        const user = userEvent.setup();

        renderLogin();

        await user.click(screen.getByRole("button", {
            name: /log in|login|sign in/i
        }));

        expect(mockLogin).not.toHaveBeenCalled();
    });
});