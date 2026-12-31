import { WeatherIconProps } from "../../../lib/types";
import { WeatherIcon } from "../WeatherIcon";
import { Cloud, Fog as FogLines } from "../primitives";

export function Fog({ className }: WeatherIconProps) {
  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-28} />
      </g>
      <FogLines y={0} />
      <FogLines y={28} delay="-1.6s" />
      <FogLines y={56} delay="-3.2s" />
    </WeatherIcon>
  );
}
