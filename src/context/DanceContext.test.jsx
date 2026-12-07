import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { AuthProvider, useAuth } from "./AuthContext";
import { DanceProvider, useDance } from "./DanceContext";
import { loginUser } from "../services/authService";

// Provide both contexts to the tests
function wrapper({ children }) {
    return (
        <AuthProvider>
            <DanceProvider>
                {children}
            </DanceProvider>
        </AuthProvider>
    );
}

// Simulate an authenticated user
async function loginAs(role) {
    const password = role === "coach"
        ? "Coach123!"
        : "Dancer123!";

    const user = await loginUser(role, password);

    sessionStorage.setItem(
        "dancehub-auth",
        JSON.stringify(user)
    );
}

describe("Dance Context", () => {

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    // Test initial team data
    it("loads initial announcements and events", () => {
        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        expect(result.current.announcements.length)
            .toBeGreaterThan(0);

        expect(result.current.events.length)
            .toBeGreaterThan(0);
    });

    // Test choreography progress
    it("marks a routine as learned", async () => {
        await loginAs("dancer");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        act(() => {
            result.current.toggleRoutineLearned(1);
        });

        expect(result.current.isRoutineLearned(1))
            .toBe(true);
    });

    // Test unmarking choreography progress
    it("marks a learned routine as not learned", async () => {
        await loginAs("dancer");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        act(() => {
            result.current.toggleRoutineLearned(1);
        });

        act(() => {
            result.current.toggleRoutineLearned(1);
        });

        expect(result.current.isRoutineLearned(1))
            .toBe(false);
    });

    // Test progress persistence
    it("saves choreography progress to localStorage", async () => {
        await loginAs("dancer");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        act(() => {
            result.current.toggleRoutineLearned(1);
        });

        const savedProgress = JSON.parse(
            localStorage.getItem("dancehub-user-progress")
        );

        expect(savedProgress["user-dancer"][1]).toBe(true);
    });

    // Test progress restoration
    it("restores saved choreography progress", async () => {
        await loginAs("dancer");

        localStorage.setItem(
            "dancehub-user-progress",
            JSON.stringify({
                "user-dancer": {
                    1: true
                }
            })
        );

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        expect(result.current.isRoutineLearned(1))
            .toBe(true);
    });

    // Test user-specific progress
    it("keeps choreography progress separate for each user", async () => {
        await loginAs("dancer");

        localStorage.setItem(
            "dancehub-user-progress",
            JSON.stringify({
                "user-dancer": { 1: true },
                "user-coach": { 2: true }
            })
        );

        const { result } = renderHook(() => ({
            dance: useDance(),
            auth: useAuth()
        }), { wrapper });

        expect(result.current.dance.isRoutineLearned(1))
            .toBe(true);

        expect(result.current.dance.isRoutineLearned(2))
            .toBe(false);

        await act(async () => {
            await result.current.auth.login(
                "coach",
                "Coach123!"
            );
        });

        expect(result.current.dance.isRoutineLearned(1))
            .toBe(false);

        expect(result.current.dance.isRoutineLearned(2))
            .toBe(true);
    });

    // Test coach announcement creation
    it("allows coaches to create announcements", async () => {
        await loginAs("coach");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        act(() => {
            result.current.addAnnouncement({
                title: "Test Announcement",
                message: "Remember to attend practice."
            });
        });

        expect(
            result.current.announcements.some(
                announcement =>
                    announcement.title === "Test Announcement"
            )
        ).toBe(true);
    });

    // Test coach announcement deletion
    it("allows coaches to delete announcements", async () => {
        await loginAs("coach");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        const id = result.current.announcements[0].id;

        act(() => {
            result.current.deleteAnnouncement(id);
        });

        expect(
            result.current.announcements.some(
                announcement => announcement.id === id
            )
        ).toBe(false);
    });

    // Test coach event creation
    it("allows coaches to create events", async () => {
        await loginAs("coach");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        act(() => {
            result.current.addEvent({
                title: "Test Practice",
                date: "2026-12-10",
                time: "6:00 PM",
                location: "Dance Studio",
                type: "Practice"
            });
        });

        expect(
            result.current.events.some(
                event => event.title === "Test Practice"
            )
        ).toBe(true);
    });

    // Test coach event deletion
    it("allows coaches to delete events", async () => {
        await loginAs("coach");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        const id = result.current.events[0].id;

        act(() => {
            result.current.deleteEvent(id);
        });

        expect(
            result.current.events.some(
                event => event.id === id
            )
        ).toBe(false);
    });

    // Test dancer announcement restrictions
    it("prevents dancers from creating or deleting announcements", async () => {
        await loginAs("dancer");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        const originalAnnouncements =
            [...result.current.announcements];

        act(() => {
            result.current.addAnnouncement({
                title: "Unauthorized Announcement",
                message: "This should not be added."
            });

            result.current.deleteAnnouncement(
                originalAnnouncements[0].id
            );
        });

        expect(result.current.announcements)
            .toEqual(originalAnnouncements);
    });

    // Test dancer event restrictions
    it("prevents dancers from creating or deleting events", async () => {
        await loginAs("dancer");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        const originalEvents = [...result.current.events];

        act(() => {
            result.current.addEvent({
                title: "Unauthorized Event",
                date: "2026-12-10",
                time: "6:00 PM",
                location: "Dance Studio",
                type: "Practice"
            });

            result.current.deleteEvent(
                originalEvents[0].id
            );
        });

        expect(result.current.events)
            .toEqual(originalEvents);
    });

    // Test coach access to dancer progress
    it("allows coaches to view dancer choreography progress", async () => {
        await loginAs("coach");

        localStorage.setItem(
            "dancehub-user-progress",
            JSON.stringify({
                "user-dancer": { 1: true }
            })
        );

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        const teamProgress = result.current.getTeamProgress();

        const dancer = teamProgress.find(
            member => member.username === "dancer"
        );

        expect(dancer).toBeDefined();
        expect(dancer.learnedRoutines[1]).toBe(true);
    });

    // Test dancer access restrictions
    it("prevents dancers from viewing overall team progress", async () => {
        await loginAs("dancer");

        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        expect(result.current.getTeamProgress())
            .toEqual([]);
    });

    // Test logged-out progress restrictions
    it("prevents logged-out users from updating progress", () => {
        const { result } = renderHook(() => useDance(), {
            wrapper
        });

        act(() => {
            result.current.toggleRoutineLearned(1);
        });

        expect(result.current.isRoutineLearned(1))
            .toBe(false);
    });
});