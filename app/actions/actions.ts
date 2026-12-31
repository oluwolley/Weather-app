"use server";

import { type City } from "@/data/cities";
import { WeatherData } from "../lib/types";

interface GeocodingPlace {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

function toCity(place: GeocodingPlace): City {
  return {
    id: place.id,
    name: place.name,
    country: place.country ?? "",
    admin1: place.admin1,
    latitude: place.latitude,
    longitude: place.longitude,
  };
}

export async function searchCities(query: string): Promise<City[]> {
  const name = query.trim();
  if (name.length < 2) {
    return [];
  }

  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", name);
  url.searchParams.set("count", "10");
  url.searchParams.set("language", "en");

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Geocoding API error: ${response.status}`);
  }

  const data = (await response.json()) as { results?: GeocodingPlace[] };
  return (data.results ?? []).map(toCity);
}

export async function getCityById(id: number): Promise<City | null> {
  if (!Number.isFinite(id)) {
    return null;
  }

  const url = new URL("https://geocoding-api.open-meteo.com/v1/get");
  url.searchParams.set("id", String(id));

  const response = await fetch(url);

  if (response.status === 400 || response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Geocoding API error: ${response.status}`);
  }

  const data = (await response.json()) as GeocodingPlace & { error?: boolean };
  if (!data?.id || data.error) {
    return null;
  }

  return toCity(data);
}

export async function getWeather(
  lat: number,
  lon: number
): Promise<WeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset&timezone=auto&forecast_days=7`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const data = await response.json();

  return {
    current: {
      temperature: Math.round(data.current.temperature_2m),
      weatherCode: data.current.weather_code,
      timezone: data.timezone,
      sunrise: data.daily.sunrise[0],
      sunset: data.daily.sunset[0],
    },
    daily: data.daily.time.map((date: string, index: number) => ({
      date,
      maxTemp: Math.round(data.daily.temperature_2m_max[index]),
      minTemp: Math.round(data.daily.temperature_2m_min[index]),
      weatherCode: data.daily.weather_code[index],
    })),
  };
}

export async function getWeatherForCities(
  coordinates: { latitude: number; longitude: number }[]
): Promise<WeatherData[]> {
  return Promise.all(
    coordinates.map(({ latitude, longitude }) => getWeather(latitude, longitude))
  );
}