export const shapes = ["Terrain", "Wave", "Torus"] as const;
export type Shape = (typeof shapes)[number];

type Plot = (x: number, y: number, radius: number, intensity: number) => void;
const { sin, cos, exp, PI } = Math;
const tau = 2 * PI;
const sq = (n: number) => n * n;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Project an evenly sampled surface. Fainter points recede into the distance.
export function sampleSurface(shape: Shape, time: number, tilt: number, plot: Plot) {
  const drift = 0.026 * sin(time * 0.66);
  const columns = 178;
  const rows = 92;
  for (let row = 0; row < rows; row++) {
    const v = row / rows;
    for (let col = 0; col < columns; col++) {
      const u = col / columns;
      if (shape === "Torus") {
        const a = tau * u + time * 0.16;
        const b = tau * v + 2 * a;
        const radius = 0.23 + 0.084 * cos(b);
        const y = radius * sin(a);
        const z = 0.115 * sin(b) + 0.064 * sin(3 * a - time * 0.55);
        const x = radius * cos(a);
        plot(0.43 + x * 0.91 + y * 0.35, 0.47 - x * 0.52 + y * (0.69 + tilt) + z * 1.08,
          0.95 + y * 1.55, 0.55 + y * 1.3);
        continue;
      }

      const x = u + (v - 0.5) * (0.16 + tilt) - 0.035;
      const edge = clamp(x * 10) * clamp(u * 5) * clamp((1 - u) * 6) * clamp(v * 5) * clamp((1 - v) * 6);
      let height;
      if (shape === "Terrain") {
        const peak = exp(-sq((u - 0.53 - drift) * 6) - sq((v - 0.36) * 4.1));
        const ridge = exp(-sq((u - 0.32 + drift) * 5) - sq((v - 0.72) * 5.1));
        const swell = exp(-sq((u - 0.82) * 6.6) - sq((v - 0.63 + drift) * 4.1));
        height = peak * 0.38 + ridge * 0.21 + swell * 0.27
          + 0.035 * sin(12 * u + 6 * v + time) + 0.038 * sin(16 * v - 6 * u + time * 0.63);
      } else {
        height = 0.16 * sin(11 * u + 4 * v + time) + 0.13 * cos(9 * v - 5 * u + time * 0.7);
      }
      const y = (shape === "Terrain" ? 0.445 : 0.33) + 0.38 * v - height;
      const intensity = edge * clamp(0.22 + 0.64 * v + 1.28 * height);
      plot(x, y, (0.87 + v * 1.28) * (0.45 + edge * 0.55), intensity);
    }
  }
}
