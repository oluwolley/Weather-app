interface LightningProps {
  x?: number;
  y?: number;
}

export function Lightning({ x = 0, y = 0 }: LightningProps) {
  return (
    <path
      d="M214 214L168 286H198L182 346L250 262H216L238 214H214Z"
      className="fill-amber-300 animate-flash"
      transform={`translate(${x}, ${y})`}
      style={{ transformOrigin: "center" }}
    />
  );
}
