"use client";

import { Layer, Line, Stage } from "react-konva";

type Props = {
  width: number;
  height: number;
  gridSize: number;
  visible: boolean;
};

export function KonvaGrid({ width, height, gridSize, visible }: Props) {
  if (!visible) return null;
  const vertical = Array.from({ length: Math.ceil(width / gridSize) + 1 }, (_, index) => index * gridSize);
  const horizontal = Array.from({ length: Math.ceil(height / gridSize) + 1 }, (_, index) => index * gridSize);

  return (
    <Stage width={width} height={height} className="pointer-events-none absolute inset-0">
      <Layer listening={false}>
        {vertical.map((x) => (
          <Line key={`v-${x}`} points={[x, 0, x, height]} stroke="#e5e7eb" strokeWidth={1} />
        ))}
        {horizontal.map((y) => (
          <Line key={`h-${y}`} points={[0, y, width, y]} stroke="#e5e7eb" strokeWidth={1} />
        ))}
      </Layer>
    </Stage>
  );
}
