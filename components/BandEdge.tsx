const PATHS = [
  "M0,70 L0,30 C150,30 190,4 350,4 C510,4 545,36 705,36 C865,36 900,8 1080,8 C1240,8 1290,40 1440,40 L1440,70 Z",
  "M0,70 L0,44 C120,44 170,10 320,10 C470,10 500,42 660,42 C820,42 860,6 1030,6 C1200,6 1250,38 1440,38 L1440,70 Z",
  "M0,70 L0,22 C130,22 200,50 380,50 C560,50 600,12 780,12 C960,12 1000,46 1180,46 C1320,46 1360,20 1440,20 L1440,70 Z",
  "M0,70 L0,38 C160,38 210,8 400,8 C590,8 620,40 800,40 C980,40 1030,10 1210,10 C1340,10 1390,32 1440,32 L1440,70 Z",
];

export function BandEdge({ variant = 0, color }: { variant?: number; color: string }) {
  return (
    <svg className="band-edge" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
      <path d={PATHS[variant % PATHS.length]} fill={color} />
    </svg>
  );
}
