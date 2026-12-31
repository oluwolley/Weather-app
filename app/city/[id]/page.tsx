import { createElement, Suspense } from "react";
import { notFound } from "next/navigation";
import { getCityById, getWeather } from "../../actions/actions";
import { getWeatherIcon } from "../../lib/weatherIcons";
import { getWeatherDescription } from "../../lib/weatherDescriptions";
import { getWeatherBackground } from "../../lib/weatherBackgrounds";
import {
  getCurrentTimeInTimezone,
  formatDate,
  getDayName,
  isNightTime,
} from "../../lib/utils";
import { DaysListItem } from "../../components/DaysListItem";
import { Temperature } from "../../components/Temperature";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function CityWeather({ params }: PageProps) {
  const { id } = await params;
  const cityId = Number(id);

  if (!Number.isInteger(cityId)) {
    notFound();
  }

  const city = await getCityById(cityId);

  if (!city) {
    notFound();
  }

  const weather = await getWeather(city.latitude, city.longitude);
  const todayForecast = weather.daily[0];
  const description = getWeatherDescription(weather.current.weatherCode);
  const isNight = isNightTime(
    weather.current.timezone,
    weather.current.sunrise,
    weather.current.sunset
  );
  const background = getWeatherBackground(weather.current.weatherCode, isNight);

  return (
    <div className={`min-h-screen bg-linear-to-b ${background}`}>
      <div className="min-h-screen bg-linear-to-b from-sky-600 to-blue-400">
        <div className="max-w-xl mx-auto py-24 px-6">
          <div className="flex flex-col gap-16 py-8">
            <section className="flex flex-col">
              <h2 className="text-xl font-semibold text-shadow-md">
                {city.name}
              </h2>
              <p className="text-base text-muted-foreground text-shadow-sm">
                {formatDate(todayForecast.date)}{" "}
                {getCurrentTimeInTimezone(weather.current.timezone)}
              </p>
            </section>
            <section className="flex justify-between items-center">
              <div className="flex flex-col gap-2">
                <span className="text-6xl font-light text-shadow-lg">
                  <Temperature value={weather.current.temperature} />
                </span>
                <p className="text-base text-muted-foreground text-shadow-sm">
                  {description}
                </p>
              </div>
              {createElement(getWeatherIcon(weather.current.weatherCode), {
                isNight,
                className: "size-28",
              })}
            </section>
            <section>
              <h2 className="text-base font-semibold mb-4 text-shadow-md">
                7-Day Forecast
              </h2>
              <ul className="flex flex-col">
                {weather.daily.map((day, index) => (
                  <DaysListItem
                    key={day.date}
                    day={getDayName(day.date, index)}
                    maxTemp={day.maxTemp}
                    minTemp={day.minTemp}
                    Icon={getWeatherIcon(day.weatherCode)}
                  />
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CityPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto py-24 px-6">
          <p className="text-sm text-muted-foreground text-shadow-sm">
            Loading weather...
          </p>
        </div>
      }
    >
      <CityWeather params={params} />
    </Suspense>
  );
}
