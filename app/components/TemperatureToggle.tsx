"use client";

import { Switch } from "@/components/ui/switch";
import { useTemperatureScale } from "../context/TemperatureScale";

export function TemperatureToggle() {
  const { unit, setUnit } = useTemperatureScale();
  const isFahrenheit = unit === "fahrenheit";

  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-sm font-medium text-shadow-sm ${
          isFahrenheit ? "text-muted-foreground" : "text-foreground"
        }`}
      >
        °C
      </span>
      <Switch
        checked={isFahrenheit}
        onCheckedChange={(checked) =>
          setUnit(checked ? "fahrenheit" : "celsius")
        }
        aria-label={
          isFahrenheit ? "Switch to Celsius" : "Switch to Fahrenheit"
        }
        className="h-8 w-14 border-0 bg-white/20 px-1 shadow-lg shadow-black/30 inset-shadow-xs inset-shadow-white/20 transition-opacity duration-150 hover:opacity-90 data-[size=default]:h-8 data-[size=default]:w-14 data-checked:bg-white/35 data-unchecked:bg-white/20 dark:data-unchecked:bg-white/20 [&_[data-slot=switch-thumb]]:size-6 [&_[data-slot=switch-thumb]]:bg-white [&_[data-slot=switch-thumb]]:shadow-md [&_[data-slot=switch-thumb]]:data-unchecked:translate-x-0 [&_[data-slot=switch-thumb]]:data-checked:translate-x-6 dark:[&_[data-slot=switch-thumb]]:data-checked:bg-white dark:[&_[data-slot=switch-thumb]]:data-unchecked:bg-white"
      />
      <span
        className={`text-sm font-medium text-shadow-sm ${
          isFahrenheit ? "text-foreground" : "text-muted-foreground"
        }`}
      >
        °F
      </span>
    </div>
  );
}
