/* A village tank at first light (light theme) or under the moon (dark theme). Colours come from globals.css. */
const Palm = ({ x, y, s, flip = false }: { x: number; y: number; s: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-2.500 0C-1.500 -30 0 -62 5 -96L9 -96C5 -62 3.500 -30 4 0Z" />
    <circle cx="7" cy="-101" r="11" />
    {[-168, -140, -112, -84, -56, -28, 0, 26, 154].map((a) => <path key={a} transform={`translate(7 -101) rotate(${a})`} d="M4 -2.500L25 -8L22 -2.500L30 0L22 2.500L25 8L4 2.500Z" />)}
  </g>);
export const Scene = () => (
  <svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--sky-1)" /><stop offset="1" stopColor="var(--sky-2)" /></linearGradient>
      <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--lake-1)" /><stop offset="1" stopColor="var(--bg)" /></linearGradient>
    </defs>
    <rect width="1200" height="262" fill="url(#sky)" />
    <circle cx="752" cy="188" r="66" fill="var(--orb)" opacity=".18" /><circle cx="752" cy="188" r="36" fill="var(--orb)" />
    <path fill="var(--hill-1)" d="M0 224C80 196 150 188 230 206C300 222 350 190 430 184C520 178 570 214 650 220C740 226 800 200 880 188C970 176 1040 206 1200 192V264H0Z" />
    <path fill="var(--hill-2)" d="M0 246C110 226 200 232 300 240C420 250 520 238 640 243C780 249 860 228 960 230C1060 232 1120 242 1200 234V264H0Z" />
    <rect y="260" width="1200" height="140" fill="url(#lake)" />
    <g fill="var(--orb)">{[[752, 270, 40, .75], [744, 280, 54, .55], [758, 291, 34, .5], [748, 303, 62, .35], [755, 317, 40, .28], [750, 332, 70, .18]].map(([x, y, w, o]) => <rect key={y} x={x - w / 2} y={y} width={w} height="3" rx="1.500" opacity={o} />)}</g>
    <g fill="var(--hill-1)" opacity=".5">{[[180, 284, 120], [420, 298, 90], [560, 276, 60], [980, 288, 130], [900, 312, 80], [300, 322, 100], [1090, 326, 70]].map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height="2" rx="1" />)}</g>
    <g fill="var(--shore)">
      <Palm x={958} y={268} s={.92} /><Palm x={1002} y={272} s={1.2} flip /><Palm x={1068} y={274} s={.8} />
      <path d="M880 272C940 260 1040 258 1200 262V292C1100 288 980 284 880 272Z" />
      <path d="M0 262C110 258 240 262 330 274C240 288 110 292 0 296Z" />
      <path d="M96 268C88 236 112 214 144 216C172 218 186 240 182 268Z" /><path d="M172 270C172 250 190 238 212 242C232 246 240 258 238 271Z" /><path d="M112 220C112 200 130 188 150 192C166 196 170 208 164 220Z" />
    </g>
    <g className="max-sm:hidden" fill="none" stroke="var(--shore)" strokeWidth="2.200" strokeLinecap="round">{[[610, 118, 1], [640, 104, .75], [664, 124, .6]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-13 -4C-8 -9 -3 -7 0 0C3 -7 8 -9 13 -4" />)}</g>
  </svg>);
