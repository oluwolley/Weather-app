import { WeatherIconProps } from "../../../lib/types";
import { WeatherIcon } from "../WeatherIcon";
import { Cloud } from "../primitives";

export function Overcast({ className }: WeatherIconProps) {
  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud x={-46} y={-36} scale={0.7} className="fill-gray-400" />
      </g>
      <g className="animate-hover [--animation-delay:-2s]">
        <Cloud x={18} y={28} />
      </g>
    </WeatherIcon>
  );
}
