interface SnowflakeProps {
  x?: number;
  y?: number;
  delay?: string;
}

export function Snowflake({ x = 0, y = 0, delay = "0s" }: SnowflakeProps) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g
        className="animate-snow"
        style={{ animationDelay: delay, transformOrigin: "center" }}
      >
        <path
          d="M0 -16V16M-14 -8L14 8M-14 8L14 -8"
          className="stroke-white"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}
