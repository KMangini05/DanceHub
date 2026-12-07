import { describe, it, expect, beforeEach } from "vitest";
import {
    registerUser,
    loginUser,
    isTokenExpired
} from "./authService";

describe("Authentication Service", () => {

    // Clear stored test data before each test
    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    // Test successful registration
    it("registers a new user successfully", async () => {
        const user = await registerUser("testdancer", "Dance123!");

        expect(user.username).toBe("testdancer");
        expect(user.role).toBe("dancer");
    });

    // Test duplicate usernames
    it("rejects duplicate usernames", async () => {
        await registerUser("testdancer", "Dance123!");

        await expect(
            registerUser("testdancer", "Dance456!")
        ).rejects.toThrow("This username is already taken.");
    });

    // Test invalid usernames
    it("rejects invalid usernames", async () => {
        await expect(
            registerUser("a", "Dance123!")
        ).rejects.toThrow(
            "Username must contain 3-20 letters, numbers, or underscores."
        );
    });

    // Test short passwords
    it("rejects passwords shorter than eight characters", async () => {
        await expect(
            registerUser("testdancer", "123")
        ).rejects.toThrow(
            "Password must be at least 8 characters long."
        );
    });

    // Test secure password storage
    it("stores a salted password hash instead of plain text", async () => {
        await registerUser("testdancer", "Dance123!");

        const users = JSON.parse(
            localStorage.getItem("dancehub-users")
        );

        const user = users.find(
            account => account.username === "testdancer"
        );

        expect(user.passwordHash).toBeDefined();
        expect(user.salt).toBeDefined();
        expect(user.passwordHash).not.toBe("Dance123!");
        expect(user.password).toBeUndefined();
    });

    // Test successful login
    it("logs in a registered user successfully", async () => {
        await registerUser("testdancer", "Dance123!");

        const user = await loginUser("testdancer", "Dance123!");

        expect(user.username).toBe("testdancer");
        expect(user.role).toBe("dancer");
        expect(user.token).toBeDefined();
    });

    // Test incorrect passwords
    it("rejects incorrect login credentials", async () => {
        await registerUser("testdancer", "Dance123!");

        await expect(
            loginUser("testdancer", "WrongPassword")
        ).rejects.toThrow("Invalid username or password.");
    });

    // Test coach role
    it("logs in the demo coach with the correct role", async () => {
        const user = await loginUser("coach", "Coach123!");

        expect(user.role).toBe("coach");
        expect(user.token).toBeDefined();
    });

    // Test valid tokens
    it("recognizes a valid token", async () => {
        const user = await loginUser("dancer", "Dancer123!");

        expect(isTokenExpired(user.token)).toBe(false);
    });

    // Test expired tokens
    it("recognizes an expired token", () => {
        const header = btoa(
            JSON.stringify({ alg: "none", typ: "JWT" })
        );

        const payload = btoa(
            JSON.stringify({
                username: "testdancer",
                role: "dancer",
                exp: Math.floor(Date.now() / 1000) - 60
            })
        );

        const expiredToken = `${header}.${payload}.`;

        expect(isTokenExpired(expiredToken)).toBe(true);
    });

    // Test malformed tokens
    it("rejects malformed tokens", () => {
        expect(isTokenExpired("invalid-token")).toBe(true);
    });
});