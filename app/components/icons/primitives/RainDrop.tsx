interface RainDropProps {
  x?: number;
  y?: number;
  delay?: string;
}

export function RainDrop({ x = 0, y = 0, delay = "0s" }: RainDropProps) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d="M0 0C8 12 12 20 12 28C12 34.6 6.6 40 0 40C-6.6 40 -12 34.6 -12 28C-12 20 -8 12 0 0Z"
        className="fill-sky-100 animate-rain"
        style={{ animationDelay: delay, transformOrigin: "center" }}
      />
    </g>
  );
}
