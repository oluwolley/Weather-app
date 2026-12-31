import { WeatherIconProps } from "../../../lib/types";
import { WeatherIcon } from "../WeatherIcon";
import { Cloud, Snowflake } from "../primitives";

interface SnowProps extends WeatherIconProps {
  flakes?: number;
}

export function Snow({ className, flakes = 4 }: SnowProps) {
  const flakePositions = [
    { x: 128, y: 286, delay: "0s" },
    { x: 176, y: 304, delay: "-0.6s" },
    { x: 224, y: 286, delay: "-1.2s" },
    { x: 272, y: 304, delay: "-1.8s" },
    { x: 152, y: 334, delay: "-0.3s" },
    { x: 248, y: 334, delay: "-1.5s" },
  ].slice(0, flakes);

  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-40} />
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

export function SlightSnow(props: WeatherIconProps) {
  return <Snow {...props} flakes={3} />;
}

export function ModerateSnow(props: WeatherIconProps) {
  return <Snow {...props} flakes={4} />;
}

export function HeavySnow(props: WeatherIconProps) {
  return <Snow {...props} flakes={6} />;
}

export function SnowGrains(props: WeatherIconProps) {
  return <Snow {...props} flakes={5} />;
}
