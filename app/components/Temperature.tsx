"use client";

import { useTemperature } from "../context/TemperatureScale";

interface TemperatureProps {
  value: number;
  className?: string;
}

export function Temperature({ value, className }: TemperatureProps) {
  const display = useTemperature(value);

  return <span className={className}>{display}</span>;
}
