import { useMemo } from 'react';

interface PinkPetalsOverlayProps {
  activeKey: number;
}

interface PetalSpec {
  id: number;
  colorClass: string;
  width: number;
  height: number;
  left: string;
  dur: string;
  delay: string;
}

export function PinkPetalsOverlay({ activeKey }: PinkPetalsOverlayProps) {
  const petals = useMemo<PetalSpec[]>(() => {
    const colorClasses = ['petal-pink-1', 'petal-pink-2', 'petal-pink-3', 'petal-pink-4'];
    return Array.from({ length: 64 }, (_, i) => {
      // Deterministic pseudo-random spread per activeKey so petals scatter naturally on each replay
      const seed = Math.sin((i + 1) * 12.9898 + activeKey * 78.233) * 43758.5453;
      const r1 = seed - Math.floor(seed);
      const seed2 = Math.sin((i + 1) * 39.346 + activeKey * 11.135) * 43758.5453;
      const r2 = seed2 - Math.floor(seed2);
      const seed3 = Math.sin((i + 1) * 93.989 + activeKey * 47.123) * 43758.5453;
      const r3 = seed3 - Math.floor(seed3);

      const width = Math.round(r1 * 8 + 10);
      const height = Math.round(width * 1.35);

      return {
        id: i,
        colorClass: colorClasses[i % colorClasses.length],
        width,
        height,
        left: `${Math.round(r2 * 98)}vw`,
        dur: `${Math.round(r3 * 2400 + 3400)}ms`,
        delay: `${Math.round(((r1 + r2) % 1) * 2600)}ms`,
      };
    });
  }, [activeKey]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {petals.map((petal) => (
        <span
          key={`${activeKey}-${petal.id}`}
          className={`pink-petal ${petal.colorClass}`}
          style={
            {
              width: `${petal.width}px`,
              height: `${petal.height}px`,
              left: petal.left,
              '--fall-dur': petal.dur,
              '--fall-delay': petal.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
