"use client";

import { useEffect, useState } from "react";
import { type City } from "@/data/cities";
import { getWeatherForCities } from "../actions/actions";
import { getWeatherDescription } from "../lib/weatherDescriptions";
import { getWeatherIcon } from "../lib/weatherIcons";
import {
  getDefaultCities,
  readSavedCities,
  writeSavedCities,
} from "../lib/savedCities";
import { isNightTime } from "../lib/utils";
import { type WeatherData } from "../lib/types";
import { AddCityDialog } from "./AddCityDialog";
import { LocationCard } from "./LocationCard";
import { SwipeToDelete } from "./SwipeToDelete";

interface CityWeather {
  city: City;
  weather: WeatherData;
}

export function HomeCityList() {
  const [userCities, setUserCities] = useState<City[]>([]);
  const [weatherData, setWeatherData] = useState<CityWeather[]>([]);
  const [hasLoadedSavedCities, setHasLoadedSavedCities] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const savedCities = readSavedCities();
    // Load the persisted city list after mount, as requested.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUserCities(savedCities ?? getDefaultCities());
    setHasLoadedSavedCities(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedSavedCities) {
      return;
    }

    writeSavedCities(userCities);
  }, [hasLoadedSavedCities, userCities]);

  useEffect(() => {
    if (!hasLoadedSavedCities) {
      return;
    }

    let cancelled = false;

    async function loadWeather() {
      setLoadError(false);

      try {
        const results = await getWeatherForCities(
          userCities.map((city) => ({
            latitude: city.latitude,
            longitude: city.longitude,
          }))
        );

        if (!cancelled) {
          setWeatherData(
            userCities.map((city, index) => ({
              city,
              weather: results[index],
            }))
          );
        }
      } catch {
        if (!cancelled) {
          setLoadError(true);
        }
      }
    }

    loadWeather();

    return () => {
      cancelled = true;
    };
  }, [hasLoadedSavedCities, userCities]);

  function handleAddCity(city: City) {
    setUserCities((currentCities) => {
      if (currentCities.some((savedCity) => savedCity.id === city.id)) {
        return currentCities;
      }

      return [...currentCities, city];
    });
  }

  function handleRemoveCity(cityId: number) {
    setUserCities((currentCities) =>
      currentCities.filter((city) => city.id !== cityId)
    );
    setWeatherData((currentWeather) =>
      currentWeather.filter((entry) => entry.city.id !== cityId)
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-4">
        {userCities.map((city) => {
          const cityWeather = weatherData.find(
            (entry) => entry.city.id === city.id
          );

          if (!cityWeather) {
            return (
              <li key={city.id}>
                <SwipeToDelete
                  label={city.name}
                  onDelete={() => handleRemoveCity(city.id)}
                >
                  <div className="overflow-hidden rounded-2xl bg-white/10 py-6 px-7 shadow-lg shadow-black/30">
                    <h2 className="text-base font-semibold text-shadow-md">
                      {city.name}
                    </h2>
                    <p className="text-sm text-muted-foreground text-shadow-sm">
                      Loading weather...
                    </p>
                  </div>
                </SwipeToDelete>
              </li>
            );
          }

          const { weather } = cityWeather;
          const Icon = getWeatherIcon(weather.current.weatherCode);
          const description = getWeatherDescription(weather.current.weatherCode);
          const isNight = isNightTime(
            weather.current.timezone,
            weather.current.sunrise,
            weather.current.sunset
          );

          return (
            <li key={city.id}>
              <SwipeToDelete
                label={city.name}
                onDelete={() => handleRemoveCity(city.id)}
              >
                <LocationCard
                  cityId={city.id}
                  name={city.name}
                  description={description}
                  temperature={weather.current.temperature}
                  timezone={weather.current.timezone}
                  Icon={Icon}
                  isNight={isNight}
                  weatherCode={weather.current.weatherCode}
                />
              </SwipeToDelete>
            </li>
          );
        })}
      </ul>
      {!hasLoadedSavedCities ? (
        <p className="text-sm text-muted-foreground text-shadow-sm">
          Loading cities...
        </p>
      ) : null}
      {loadError ? (
        <p className="text-sm text-muted-foreground text-shadow-sm">
          Unable to load weather right now.
        </p>
      ) : null}
      <AddCityDialog
        existingIds={userCities.map((city) => city.id)}
        onAddCity={handleAddCity}
      />
    </div>
  );
}
