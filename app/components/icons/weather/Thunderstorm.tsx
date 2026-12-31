import { WeatherIconProps } from "../../../lib/types";
import { WeatherIcon } from "../WeatherIcon";
import { Cloud, Hail, Lightning } from "../primitives";

export function Thunderstorm({ className }: WeatherIconProps) {
  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-36} />
      </g>
      <Lightning y={-8} />
    </WeatherIcon>
  );
}

export function ThunderstormHail({ className }: WeatherIconProps) {
  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-40} />
      </g>
      <Lightning y={-16} />
      <Hail x={132} y={312} />
      <Hail x={252} y={320} delay="-0.4s" />
    </WeatherIcon>
  );
}

export function ThunderstormHeavyHail({ className }: WeatherIconProps) {
  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-40} />
      </g>
      <Lightning y={-16} />
      <Hail x={124} y={308} />
      <Hail x={168} y={328} delay="-0.25s" />
      <Hail x={232} y={308} delay="-0.5s" />
      <Hail x={268} y={328} delay="-0.75s" />
    </WeatherIcon>
  );
}
