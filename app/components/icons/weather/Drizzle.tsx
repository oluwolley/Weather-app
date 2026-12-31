import { WeatherIconProps } from "../../../lib/types";
import { WeatherIcon } from "../WeatherIcon";
import { Cloud, RainDrop } from "../primitives";

interface DrizzleProps extends WeatherIconProps {
  drops?: number;
}

export function Drizzle({ className, drops = 3 }: DrizzleProps) {
  const dropPositions = [
    { x: 132, y: 278, delay: "0s" },
    { x: 192, y: 290, delay: "-0.35s" },
    { x: 252, y: 278, delay: "-0.7s" },
    { x: 162, y: 322, delay: "-0.2s" },
    { x: 222, y: 322, delay: "-0.55s" },
  ].slice(0, drops);

  return (
    <WeatherIcon className={className}>
      <g className="animate-hover">
        <Cloud y={-36} />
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

export function LightDrizzle(props: WeatherIconProps) {
  return <Drizzle {...props} drops={3} />;
}

export function ModerateDrizzle(props: WeatherIconProps) {
  return <Drizzle {...props} drops={4} />;
}

export function DenseDrizzle(props: WeatherIconProps) {
  return <Drizzle {...props} drops={5} />;
}
