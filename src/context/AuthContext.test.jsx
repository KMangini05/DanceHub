import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { AuthProvider, useAuth } from "./AuthContext";
import { loginUser } from "../services/authService";

describe("Authentication Context", () => {

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    // Test initial authentication state
    it("starts with no authenticated user", () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        expect(result.current.user).toBeNull();
        expect(result.current.isAuthenticated).toBe(false);
    });

    // Test successful login
    it("updates authentication state after login", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await result.current.login("dancer", "Dancer123!");
        });

        expect(result.current.isAuthenticated).toBe(true);
        expect(result.current.user.username).toBe("dancer");
        expect(result.current.user.role).toBe("dancer");
    });

    // Test session storage
    it("stores the authenticated user in sessionStorage", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await result.current.login("dancer", "Dancer123!");
        });

        const savedUser = JSON.parse(
            sessionStorage.getItem("dancehub-auth")
        );

        expect(savedUser.username).toBe("dancer");
        expect(savedUser.token).toBeDefined();
    });

    // Test session restoration
    it("restores an existing authenticated session", async () => {
        const user = await loginUser("dancer", "Dancer123!");

        sessionStorage.setItem(
            "dancehub-auth",
            JSON.stringify(user)
        );

        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        expect(result.current.isAuthenticated).toBe(true);
        expect(result.current.user.username).toBe("dancer");
    });

    // Test logout
    it("clears authentication state and storage after logout", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await result.current.login("dancer", "Dancer123!");
        });

        act(() => {
            result.current.logout();
        });

        expect(result.current.user).toBeNull();
        expect(result.current.isAuthenticated).toBe(false);
        expect(sessionStorage.getItem("dancehub-auth")).toBeNull();
    });

    // Test dancer permissions
    it("identifies dancer permissions correctly", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await result.current.login("dancer", "Dancer123!");
        });

        expect(result.current.hasRole("dancer")).toBe(true);
        expect(result.current.hasRole("coach")).toBe(false);
    });

    // Test coach permissions
    it("identifies coach permissions correctly", async () => {
        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        await act(async () => {
            await result.current.login("coach", "Coach123!");
        });

        expect(result.current.hasRole("coach")).toBe(true);
        expect(result.current.hasRole("dancer")).toBe(false);
    });

    // Test expired sessions
    it("rejects and removes expired sessions", async () => {
        const header = btoa(
            JSON.stringify({ alg: "none", typ: "JWT" })
        );

        const payload = btoa(
            JSON.stringify({
                username: "dancer",
                role: "dancer",
                exp: Math.floor(Date.now() / 1000) - 60
            })
        );

        sessionStorage.setItem(
            "dancehub-auth",
            JSON.stringify({
                username: "dancer",
                role: "dancer",
                token: `${header}.${payload}.`
            })
        );

        const { result } = renderHook(() => useAuth(), {
            wrapper: AuthProvider
        });

        expect(result.current.isAuthenticated).toBe(false);

        await waitFor(() => {
            expect(
                sessionStorage.getItem("dancehub-auth")
            ).toBeNull();
        });
    });
});