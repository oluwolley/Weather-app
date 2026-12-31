import { WeatherIconProps } from "../../../lib/types";
import { WeatherIcon } from "../WeatherIcon";
import { Cloud, Moon, RainDrop, Snowflake, Sun } from "../primitives";

interface RainShowersProps extends WeatherIconProps {
  drops?: number;
}

export function RainShowers({
  isNight,
  className,
  drops = 4,
}: RainShowersProps) {
  const dropPositions = [
    { x: 132, y: 286, delay: "0s" },
    { x: 176, y: 302, delay: "-0.25s" },
    { x: 220, y: 286, delay: "-0.5s" },
    { x: 264, y: 302, delay: "-0.75s" },
    { x: 198, y: 330, delay: "-0.15s" },
  ].slice(0, drops);

  return (
    <WeatherIcon className={className}>
      {isNight ? <Moon x={28} y={-28} /> : <Sun x={28} y={-28} />}
      <g className="animate-hover">
        <Cloud x={-16} y={-8} />
      </g>
      {dropPositions.map((drop) => (
        <RainDrop
          key={`${drop.x}-${drop.y}`}
          x={drop.x}
          y={drop.y}
          delay={drop.delay}
        />
      ))}
    </WeatherIcon>
  );
}

export function SlightRainShowers(props: WeatherIconProps) {
  return <RainShowers {...props} drops={3} />;
}

export function ModerateRainShowers(props: WeatherIconProps) {
  return <RainShowers {...props} drops={4} />;
}

export function ViolentRainShowers(props: WeatherIconProps) {
  return <RainShowers {...props} drops={5} />;
}

interface SnowShowersProps extends WeatherIconProps {
  flakes?: number;
}

export function SnowShowers({
  isNight,
  className,
  flakes = 4,
}: SnowShowersProps) {
  const flakePositions = [
    { x: 140, y: 294, delay: "0s" },
    { x: 192, y: 310, delay: "-0.7s" },
    { x: 244, y: 294, delay: "-1.4s" },
    { x: 168, y: 336, delay: "-0.4s" },
    { x: 220, y: 336, delay: "-1.1s" },
  ].slice(0, flakes);

  return (
    <WeatherIcon className={className}>
      {isNight ? <Moon x={28} y={-28} /> : <Sun x={28} y={-28} />}
      <g className="animate-hover">
        <Cloud x={-16} y={-8} />
      </g>
      {flakePositions.map((flake) => (
        <Snowflake
          key={`${flake.x}-${flake.y}`}
          x={flake.x}
          y={flake.y}
          delay={flake.delay}
        />
      ))}
    </WeatherIcon>
  );
}

export function SlightSnowShowers(props: WeatherIconProps) {
  return <SnowShowers {...props} flakes={3} />;
}

export function HeavySnowShowers(props: WeatherIconProps) {
  return <SnowShowers {...props} flakes={5} />;
}
