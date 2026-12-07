import {
    describe,
    it,
    expect,
    beforeEach,
    afterEach,
    vi
} from "vitest";

import { getWeatherForecast as getWeather } from "./weatherService";

// Simulated weather API response
const mockWeatherData = {
    daily: {
        time: ["2026-12-10", "2026-12-11"],
        temperature_2m_max: [75, 78],
        temperature_2m_min: [55, 57],
        precipitation_probability_max: [0, 10],
        weather_code: [0, 2]
    }
};

describe("Weather Service", () => {

    beforeEach(() => {
        vi.stubGlobal("fetch", vi.fn());
        vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    // Test successful API response
    it("fetches weather data successfully", async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: async () => mockWeatherData
        });

        const data = await getWeather();

        expect(data).toEqual(mockWeatherData);
    });

    // Test that the correct API is requested
    it("requests weather data from Open-Meteo", async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: async () => mockWeatherData
        });

        await getWeather();

        expect(fetch).toHaveBeenCalledTimes(1);

        expect(fetch.mock.calls[0][0]).toContain(
            "api.open-meteo.com"
        );
    });

    // Test unsuccessful HTTP response
    it("handles unsuccessful API responses", async () => {
        fetch.mockResolvedValue({
            ok: false,
            status: 500
        });

        await expect(getWeather()).rejects.toThrow();
    });

    // Test network failure
    it("handles network errors", async () => {
        fetch.mockRejectedValue(
            new Error("Network error")
        );

        await expect(getWeather()).rejects.toThrow();
    });

    // Test invalid JSON responses
    it("handles invalid JSON responses", async () => {
        fetch.mockResolvedValue({
            ok: true,
            json: async () => {
                throw new Error("Invalid JSON");
            }
        });

        await expect(getWeather()).rejects.toThrow();
    });
});