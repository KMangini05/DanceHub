import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Register from "./Register";
import { useAuth } from "../context/AuthContext";

// Mock the authentication context
vi.mock("../context/AuthContext", () => ({
    useAuth: vi.fn()
}));

const mockRegister = vi.fn();

// Render the registration page
function renderRegister() {
    return render(
        <MemoryRouter initialEntries={["/register"]}>
            <Routes>
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<h2>Login Page</h2>} />
            </Routes>
        </MemoryRouter>
    );
}

// Helper function to complete the registration form
async function fillForm(user, username, password, confirmPassword) {
    await user.type(
        screen.getByLabelText(/^username$/i),
        username
    );

    await user.type(
        screen.getByLabelText(/^password$/i),
        password
    );

    await user.type(
        screen.getByLabelText(/confirm password/i),
        confirmPassword
    );
}

describe("Registration Page", () => {

    beforeEach(() => {
        vi.resetAllMocks();

        useAuth.mockReturnValue({
            register: mockRegister
        });
    });

    // Test that the registration form displays
    it("displays the registration form", () => {
        renderRegister();

        expect(
            screen.getByLabelText(/^username$/i)
        ).toBeInTheDocument();

        expect(
            screen.getByLabelText(/^password$/i)
        ).toBeInTheDocument();

        expect(
            screen.getByLabelText(/confirm password/i)
        ).toBeInTheDocument();
    });

    // Test password length validation
    it("rejects short passwords", async () => {
        const user = userEvent.setup();

        renderRegister();

        await fillForm(user, "testdancer", "123", "123");

        await user.click(screen.getByRole("button", {
            name: /create account|register|sign up/i
        }));

        expect(
            screen.getByRole("alert")
        ).toHaveTextContent(/8 characters/i);

        expect(mockRegister).not.toHaveBeenCalled();
    });

    // Test matching passwords
    it("rejects passwords that do not match", async () => {
        const user = userEvent.setup();

        renderRegister();

        await fillForm(
            user,
            "testdancer",
            "Dance123!",
            "Dance456!"
        );

        await user.click(screen.getByRole("button", {
            name: /create account|register|sign up/i
        }));

        expect(
            screen.getByRole("alert")
        ).toHaveTextContent(/passwords do not match/i);

        expect(mockRegister).not.toHaveBeenCalled();
    });

    // Test successful registration
    it("redirects to login after successful registration", async () => {
        const user = userEvent.setup();

        mockRegister.mockResolvedValue({
            username: "testdancer",
            role: "dancer"
        });

        renderRegister();

        await fillForm(
            user,
            "testdancer",
            "Dance123!",
            "Dance123!"
        );

        await user.click(screen.getByRole("button", {
            name: /create account|register|sign up/i
        }));

        expect(mockRegister).toHaveBeenCalledWith(
            "testdancer",
            "Dance123!"
        );

        expect(
            await screen.findByText("Login Page")
        ).toBeInTheDocument();
    });

    // Test registration error messages
    it("displays an error when registration fails", async () => {
        const user = userEvent.setup();

        mockRegister.mockRejectedValue(
            new Error("This username is already taken.")
        );

        renderRegister();

        await fillForm(
            user,
            "testdancer",
            "Dance123!",
            "Dance123!"
        );

        await user.click(screen.getByRole("button", {
            name: /create account|register|sign up/i
        }));

        expect(
            await screen.findByRole("alert")
        ).toHaveTextContent("This username is already taken.");
    });
});