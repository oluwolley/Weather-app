import { WeatherIcon } from "./types";
import {
  ClearSky,
  DenseDrizzle,
  FreezingDrizzle,
  FreezingRain,
  Fog,
  HeavyRain,
  HeavySnow,
  HeavySnowShowers,
  LightDrizzle,
  MainlyClear,
  ModerateDrizzle,
  ModerateRain,
  ModerateRainShowers,
  ModerateSnow,
  Overcast,
  PartlyCloudy,
  SlightRain,
  SlightRainShowers,
  SlightSnow,
  SlightSnowShowers,
  SnowGrains,
  Thunderstorm,
  ThunderstormHail,
  ThunderstormHeavyHail,
  ViolentRainShowers,
} from "../components/icons/weather";

export function getWeatherIcon(code: number): WeatherIcon {
  if (code === 0) return ClearSky;
  if (code === 1) return MainlyClear;
  if (code === 2) return PartlyCloudy;
  if (code === 3) return Overcast;
  if (code === 45 || code === 48) return Fog;
  if (code === 51) return LightDrizzle;
  if (code === 53) return ModerateDrizzle;
  if (code === 55) return DenseDrizzle;
  if (code === 56 || code === 57) return FreezingDrizzle;
  if (code === 61) return SlightRain;
  if (code === 63) return ModerateRain;
  if (code === 65) return HeavyRain;
  if (code === 66 || code === 67) return FreezingRain;
  if (code === 71) return SlightSnow;
  if (code === 73) return ModerateSnow;
  if (code === 75) return HeavySnow;
  if (code === 77) return SnowGrains;
  if (code === 80) return SlightRainShowers;
  if (code === 81) return ModerateRainShowers;
  if (code === 82) return ViolentRainShowers;
  if (code === 85) return SlightSnowShowers;
  if (code === 86) return HeavySnowShowers;
  if (code === 95) return Thunderstorm;
  if (code === 96) return ThunderstormHail;
  if (code === 99) return ThunderstormHeavyHail;

  return Overcast;
}
