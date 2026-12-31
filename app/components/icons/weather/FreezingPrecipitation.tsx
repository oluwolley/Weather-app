import { WeatherIconProps } from "../../../lib/types";
import { WeatherIcon } from "../WeatherIcon";
import { Cloud, RainDrop, Snowflake } from "../primitives";

export function FreezingDrizzle({ className }: WeatherIconProps) {
  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-36} />
      </g>
      <RainDrop x={140} y={282} />
      <Snowflake x={192} y={300} delay="-0.6s" />
      <RainDrop x={244} y={282} delay="-0.4s" />
    </WeatherIcon>
  );
}

export function FreezingRain({ className }: WeatherIconProps) {
  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-40} />
      </g>
      <RainDrop x={128} y={282} />
      <Snowflake x={176} y={304} delay="-0.5s" />
      <RainDrop x={224} y={282} delay="-0.3s" />
      <Snowflake x={264} y={304} delay="-1.1s" />
    </WeatherIcon>
  );
}
