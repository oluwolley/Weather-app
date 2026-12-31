import { cities, type City } from "@/data/cities";

export const SAVED_CITIES_KEY = "saved-cities";

export const DEFAULT_CITY_SLUGS = ["london", "new-york", "tokyo"] as const;

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}

export function getCityById(id: number): City | undefined {
  return cities.find((city) => city.id === id);
}

export function getDefaultCities(): City[] {
  return DEFAULT_CITY_SLUGS.map((slug) => getCityBySlug(slug)).filter(
    (city): city is City => city !== undefined
  );
}

function isCityRecord(value: unknown): value is City {
  if (!value || typeof value !== "object") {
    return false;
  }

  const city = value as Partial<City>;
  return (
    typeof city.id === "number" &&
    typeof city.name === "string" &&
    typeof city.country === "string" &&
    typeof city.latitude === "number" &&
    typeof city.longitude === "number"
  );
}

export function readSavedCities(): City[] | null {
  try {
    const stored = localStorage.getItem(SAVED_CITIES_KEY);
    if (!stored) {
      return null;
    }

    const parsed = JSON.parse(stored) as unknown;
    if (!Array.isArray(parsed)) {
      return null;
    }

    if (parsed.length === 0) {
      return [];
    }

    const savedCities = parsed
      .map((entry) => {
        if (typeof entry === "string") {
          return getCityBySlug(entry);
        }

        if (isCityRecord(entry)) {
          return {
            id: entry.id,
            name: entry.name,
            slug: entry.slug,
            country: entry.country,
            admin1: entry.admin1,
            latitude: entry.latitude,
            longitude: entry.longitude,
          } satisfies City;
        }

        return undefined;
      })
      .filter((city): city is City => city !== undefined);

    return savedCities.length > 0 ? savedCities : null;
  } catch {
    return null;
  }
}

export function writeSavedCities(savedCities: City[]) {
  try {
    localStorage.setItem(SAVED_CITIES_KEY, JSON.stringify(savedCities));
  } catch {
    // Ignore storage failures so adding a city still works in memory.
  }
}
