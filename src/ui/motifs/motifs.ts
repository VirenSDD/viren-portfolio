import { circle, petal, polar, radial, shape, teardrop, wave, type Command, type Point } from './geometry';

export interface Motif {
  readonly label: string;
  readonly layers: readonly (readonly string[])[];
}

const rosette = (at: Point, size: number, petals = 5): string[] =>
  radial(petals, (angle) => shape(petal(size * 0.25, size, size * 0.4), { angle, at }), -90);

const feather = (length: number): Command[] => [
  ['M', [0, 0]],
  ['C', [length * 0.3, -8], [length * 0.8, -10], [length, 0]],
  ['C', [length * 0.8, 10], [length * 0.3, 8], [0, 0]],
];

const barbs = (length: number, at: Point, angle: number): string[] =>
  [0.35, 0.55, 0.75].flatMap((t) => [
    shape([['M', [length * t, 0]], ['L', [length * (t + 0.1), -6]]], { angle, at }),
    shape([['M', [length * t, 0]], ['L', [length * (t + 0.1), 6]]], { angle, at }),
  ]);

const mandala: Motif = {
  label: 'rangoli',
  layers: [
    [circle([0, 0], 8)],
    radial(8, (angle) => shape(petal(10, 38, 9), { angle })),
    [circle([0, 0], 42)],
    [
      ...radial(8, (angle) => shape(petal(44, 80, 14), { angle }), 22.5),
      ...radial(8, (angle) => shape(petal(44, 62, 6), { angle })),
    ],
    radial(16, (angle) => {
      const [x1, y1] = polar(84, angle);
      const [cx, cy] = polar(94, angle + 11.25);
      const [x2, y2] = polar(84, angle + 22.5);
      return `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
    }),
    radial(16, (angle) => circle(polar(98, angle + 11.25), 1.6)),
  ],
};

const diya: Motif = {
  label: 'diya',
  layers: [
    ['M-62,8 Q0,26 62,8', 'M-62,8 C-55,52 55,52 62,8', 'M62,8 Q78,6 86,-4 Q74,10 60,16'],
    ['M-22,44 Q-26,54 -36,58 L36,58 Q26,54 22,44', wave([-44, 24], [44, 24], 6, 5)],
    ['M0,4 C-16,-14 -8,-38 0,-62 C8,-38 16,-14 0,4 Z', 'M0,10 L0,2'],
    ['M0,-4 C-7,-14 -4,-26 0,-38 C4,-26 7,-14 0,-4'],
    [-160, -133, -107, -90, -73, -47, -20].map((angle) => {
      const [x1, y1] = polar(46, angle, [0, -28]);
      const [x2, y2] = polar(60, angle, [0, -28]);
      return `M${x1},${y1} L${x2},${y2}`;
    }),
    [-146, -120, -98, -82, -60, -34].map((angle) => circle(polar(68, angle, [0, -28]), 1.6)),
  ],
};

const tailCenter: Point = [-28, 58];
const tailAngles = [-124, -109, -94, -79, -64, -49, -34, -19, -4];

const peacock: Motif = {
  label: 'pavo real',
  layers: [
    [
      'M-30,62 C-50,60 -60,40 -52,20 C-48,8 -46,-6 -52,-18',
      'M-52,-18 C-40,-6 -38,10 -32,30 C-26,44 -22,56 -30,62',
      'M-40,62 L-42,82 M-32,62 L-30,82',
    ],
    [circle([-54, -24], 6), 'M-60,-26 L-69,-22 L-60,-20'],
    [
      'M-54,-30 L-62,-46 M-54,-30 L-54,-49 M-54,-30 L-46,-46',
      circle([-62, -48], 1.8),
      circle([-54, -51], 1.8),
      circle([-46, -48], 1.8),
    ],
    tailAngles.map((angle) => shape([['M', [16, 0]], ['Q', [44, 4], [70, 0]]], { angle, at: tailCenter })),
    tailAngles.map((angle) => shape(teardrop(26, 10), { angle, at: polar(70, angle, tailCenter) })),
    tailAngles.map((angle) => circle(polar(84, angle, tailCenter), 4)),
  ],
};

const cruzDeMayo: Motif = {
  label: 'cruz de mayo',
  layers: [
    ['M-9,-88 L9,-88 L9,-48 L64,-48 L64,-30 L9,-30 L9,92 L-9,92 L-9,-30 L-64,-30 L-64,-48 L-9,-48 Z'],
    [
      'M-64,-30 Q-32,-2 -9,-30',
      'M9,-30 Q32,-2 64,-30',
      'M14,-20 Q28,0 14,20 Q0,40 14,60 Q28,78 14,92',
      'M-14,-20 Q-28,0 -14,20 Q0,40 -14,60 Q-28,78 -14,92',
    ],
    [
      ...[
        [-36, -14, 120],
        [36, -14, 60],
        [22, 10, -30],
        [-22, 10, 210],
        [22, 50, -30],
        [-22, 50, 210],
      ].map(([x, y, angle]) => shape(teardrop(10, 4), { angle: angle!, at: [x!, y!] })),
    ],
    [...rosette([0, -88], 16), ...rosette([64, -39], 14), ...rosette([-64, -39], 14), ...rosette([0, -39], 22, 8)],
    [circle([0, -88], 3), circle([64, -39], 3), circle([-64, -39], 3), circle([0, -39], 4)],
  ],
};

const plumes: [Point, number, number][] = [
  [[38, -26], -100, 72],
  [[44, -24], -74, 66],
  [[50, -20], -50, 54],
  [[-36, -26], -112, 52],
];

const confetti: Point[] = [
  [-80, 40],
  [-58, 56],
  [-30, 46],
  [-8, 60],
  [-88, -60],
  [-70, -82],
  [86, 40],
  [60, 56],
  [-50, 84],
  [20, 88],
];

const carnaval: Motif = {
  label: 'carnaval',
  layers: [
    ['M-72,-6 C-72,-34 -30,-36 0,-18 C30,-36 72,-34 72,-6 C72,22 36,30 18,14 Q0,2 -18,14 C-36,30 -72,22 -72,-6 Z'],
    ['M-52,-6 Q-34,-22 -16,-6 Q-34,6 -52,-6', 'M52,-6 Q34,-22 16,-6 Q34,6 52,-6'],
    ['M70,4 Q82,40 72,96'],
    plumes.map(([at, angle, length]) => shape(feather(length), { angle, at })),
    plumes.flatMap(([at, angle, length]) => barbs(length, at, angle)),
    [wave([-96, 72], [52, 72], 8, 9)],
    confetti.map((point) => circle(point, 1.8)),
  ],
};

const stripeYs = [20, 34, 48, 62, 76];
const skirtHalfWidth = (y: number): number => 22 + ((y - 4) / 88) * 36;

const mago: Motif = {
  label: 'traje de mago',
  layers: [
    ['M-42,-66 Q0,-80 42,-66 Q0,-58 -42,-66', 'M-20,-70 C-18,-94 18,-94 20,-70'],
    [circle([0, -50], 11), 'M-11,-54 Q-17,-40 -6,-36', 'M11,-54 Q17,-40 6,-36'],
    [
      'M-16,-34 L-22,4 L22,4 L16,-34',
      'M-16,-34 Q-30,-28 -34,-8 Q-36,4 -30,12',
      'M16,-34 Q30,-28 34,-8 Q36,4 30,12',
    ],
    ['M-6,-30 L6,-24 L-6,-18 L6,-12 L-6,-6 L6,0'],
    ['M-22,4 C-36,40 -50,70 -58,92 L58,92 C50,70 36,40 22,4'],
    ...stripeYs.map((y) => {
      const w = skirtHalfWidth(y);
      return [`M${-w},${y} Q0,${y + 5} ${w},${y}`];
    }),
  ],
};

const sun: Point = [48, -52];

const teide: Motif = {
  label: 'Teide',
  layers: [
    [wave([-96, 78], [96, 78], 12, 3), wave([-76, 90], [76, 90], 10, 3)],
    ['M-98,66 C-70,58 -55,40 -40,26 Q-30,18 -24,8 C-20,0 -14,-4 -10,-12 L-4,-30 Q0,-34 4,-30 L12,-12 C24,8 50,40 98,62'],
    ['M-4,-30 L-8,-20 M4,-30 L8,-18 M-24,8 L-18,10'],
    [circle(sun, 14)],
    radial(12, (angle) => shape(petal(18, 32, 5), { angle, at: sun })),
    radial(12, (angle) => circle(polar(38, angle, sun), 1.5), 15),
  ],
};

const loto: Motif = {
  label: 'flor de loto',
  layers: [
    [wave([-90, 62], [90, 62], 10, 3), wave([-66, 74], [66, 74], 8, 3)],
    ['M-54,48 Q0,64 54,48', 'M0,44 C-22,12 -14,-30 0,-64 C14,-30 22,12 0,44'],
    ['M0,44 C-30,30 -48,-4 -42,-40 C-22,-24 -8,10 0,44', 'M0,44 C30,30 48,-4 42,-40 C22,-24 8,10 0,44'],
    ['M0,44 C-40,44 -70,24 -84,-2 C-54,-8 -22,14 0,44', 'M0,44 C40,44 70,24 84,-2 C54,-8 22,14 0,44'],
    ['M0,32 L0,-44', 'M-6,30 Q-24,0 -32,-26', 'M6,30 Q24,0 32,-26'],
    [circle([0, -76], 1.8), circle([-24, -68], 1.6), circle([24, -68], 1.6), circle([-44, -54], 1.4), circle([44, -54], 1.4)],
  ],
};

export const motifs = { mandala, diya, peacock, cruzDeMayo, carnaval, mago, teide, loto } satisfies Record<
  string,
  Motif
>;

export type MotifName = keyof typeof motifs;
