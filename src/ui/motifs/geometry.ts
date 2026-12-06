export type Point = readonly [number, number];

export type Command =
  | readonly ['M' | 'L', Point]
  | readonly ['Q', Point, Point]
  | readonly ['C', Point, Point, Point]
  | readonly ['Z'];

export interface Transform {
  readonly angle?: number;
  readonly at?: Point;
  readonly scale?: number;
}

const round = (n: number): string => String(Math.round(n * 100) / 100);

const apply = ([x, y]: Point, { angle = 0, at = [0, 0], scale = 1 }: Transform): Point => {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return [at[0] + scale * (x * cos - y * sin), at[1] + scale * (x * sin + y * cos)];
};

export const shape = (commands: readonly Command[], transform: Transform = {}): string =>
  commands
    .map(([op, ...points]) => op + points.map((p) => apply(p, transform).map(round).join(',')).join(' '))
    .join(' ');

export const circle = ([cx, cy]: Point, r: number): string =>
  `M${round(cx + r)},${round(cy)} A${r},${r} 0 1 1 ${round(cx - r)},${round(cy)} A${r},${r} 0 1 1 ${round(cx + r)},${round(cy)}`;

export const polar = (r: number, angle: number, [cx, cy]: Point = [0, 0]): Point => {
  const rad = (angle * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
};

export const radial = (
  count: number,
  build: (angle: number, index: number) => string,
  offset = 0,
): string[] => Array.from({ length: count }, (_, i) => build(offset + (360 / count) * i, i));

export const petal = (inner: number, outer: number, width: number): Command[] => {
  const span = outer - inner;
  return [
    ['M', [inner, 0]],
    ['C', [inner + span * 0.25, width], [inner + span * 0.75, width * 0.7], [outer, 0]],
    ['C', [inner + span * 0.75, -width * 0.7], [inner + span * 0.25, -width], [inner, 0]],
  ];
};

export const teardrop = (length: number, width: number): Command[] => [
  ['M', [0, 0]],
  ['C', [length * 0.3, -width], [length, -width], [length, 0]],
  ['C', [length, width], [length * 0.3, width], [0, 0]],
];

export const wave = (from: Point, to: Point, bumps: number, height: number): string => {
  const step = (to[0] - from[0]) / bumps;
  const parts = [`M${round(from[0])},${round(from[1])}`];
  for (let i = 0; i < bumps; i++) {
    const x = from[0] + step * i;
    const sign = i % 2 === 0 ? -1 : 1;
    parts.push(`Q${round(x + step / 2)},${round(from[1] + sign * height)} ${round(x + step)},${round(from[1])}`);
  }
  return parts.join(' ');
};
