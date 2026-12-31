import { WeatherIconProps } from "../../../lib/types";
import { WeatherIcon } from "../WeatherIcon";
import { Cloud, RainDrop } from "../primitives";

interface RainProps extends WeatherIconProps {
  drops?: number;
}

export function Rain({ className, drops = 5 }: RainProps) {
  const dropPositions = [
    { x: 118, y: 276, delay: "0s" },
    { x: 156, y: 292, delay: "-0.2s" },
    { x: 194, y: 276, delay: "-0.4s" },
    { x: 232, y: 292, delay: "-0.6s" },
    { x: 270, y: 276, delay: "-0.8s" },
    { x: 138, y: 324, delay: "-0.15s" },
    { x: 214, y: 324, delay: "-0.5s" },
  ].slice(0, drops);

  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-40} />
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

export function SlightRain(props: WeatherIconProps) {
  return <Rain {...props} drops={4} />;
}

export function ModerateRain(props: WeatherIconProps) {
  return <Rain {...props} drops={5} />;
}

export function HeavyRain(props: WeatherIconProps) {
  return <Rain {...props} drops={7} />;
}
