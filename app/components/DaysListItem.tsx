import { WeatherIcon } from "../lib/types";
import { Temperature } from "./Temperature";

interface DaysListItemProps {
  day: string;
  maxTemp: number;
  minTemp: number;
  Icon: WeatherIcon;
}

export function DaysListItem({
  day,
  maxTemp,
  minTemp,
  Icon,
}: DaysListItemProps) {
  return (
    <li className="flex items-end justify-between gap-4 py-4 border-t border-muted-foreground [--animation-duration:0]">
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-medium text-shadow-sm">{day}</h3>
        <div className="flex gap-4 text-base font-normal">
          <span>
            H: <Temperature value={maxTemp} />
          </span>
          <span className="text-muted-foreground text-shadow-sm">
            L: <Temperature value={minTemp} />
          </span>
        </div>
      </div>
      <Icon className="size-12" />
    </li>
  );
}