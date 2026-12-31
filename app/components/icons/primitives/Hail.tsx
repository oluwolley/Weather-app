interface HailProps {
  x?: number;
  y?: number;
  delay?: string;
}

export function Hail({ x = 0, y = 0, delay = "0s" }: HailProps) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        cx="0"
        cy="0"
        r="11"
        className="fill-white animate-rain"
        style={{ animationDelay: delay, transformOrigin: "center" }}
      />
    </g>
  );
}
