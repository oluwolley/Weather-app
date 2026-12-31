interface FogProps {
  y?: number;
  delay?: string;
}

export function Fog({ y = 0, delay = "0s" }: FogProps) {
  return (
    <g transform={`translate(0, ${y})`}>
      <rect
        x="78"
        y="292"
        width="228"
        height="16"
        rx="8"
        className="fill-gray-200/80 animate-fog"
        style={{ animationDelay: delay }}
      />
    </g>
  );
}
