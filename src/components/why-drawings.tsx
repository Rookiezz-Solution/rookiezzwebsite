/* One line drawing per reason in "Why Rookiezz", in the same order as whyUs in site.ts. White glass on a dark card. */

const glass = { fill: "#fff", fillOpacity: 0.14, stroke: "#fff", strokeOpacity: 0.5, strokeWidth: 1.5 };
const thin = { fill: "none", stroke: "#fff", strokeOpacity: 0.3, strokeWidth: 1.5 };
const bright = { fill: "none", stroke: "#fff", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round", filter: "url(#why-glow)" } as const;

function Label({ x, y, size, dark, children }: { x: number; y: number; size: number; dark?: boolean; children: string }) {
  return (
    <text x={x} y={y + size * 0.35} fontSize={size} textAnchor="middle" fill={dark ? "#5416b5" : "#fff"}>
      {children}
    </text>
  );
}

function Disc({ x, y, r, size = 20, on, children }: { x: number; y: number; r: number; size?: number; on?: boolean; children: string }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} {...(on ? { fill: "#fff", filter: "url(#why-glow)" } : glass)} />
      <Label x={x} y={y} size={size} dark={on}>
        {children}
      </Label>
    </>
  );
}

function Pill({ x, y, w, h, size, on, children }: { x: number; y: number; w: number; h: number; size: number; on?: boolean; children: string }) {
  return (
    <>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} {...(on ? { fill: "#fff" } : { fill: "#4a1a9e", stroke: "#fff", strokeOpacity: 0.5 })} />
      <Label x={x} y={y} size={size} dark={on}>
        {children}
      </Label>
    </>
  );
}

/** You in the middle, the team around you. Initials of the people on the About page, without the CEO. */
const team = ["AP", "AR", "AB", "PR", "PK", "SK"].map((initials, i) => {
  const angle = ((i * 60 - 90) * Math.PI) / 180;
  const x = Math.round(260 + 165 * Math.cos(angle)), y = Math.round(200 + 130 * Math.sin(angle));
  const far = Math.hypot(x - 260, y - 200);
  return { initials, x, y, line: `M260 200L${(x - (36 * (x - 260)) / far).toFixed(0)} ${(y - (36 * (y - 200)) / far).toFixed(0)}` }; // stops at the edge of the disc
});

export const drawings = [
  <>
    {team.map((p) => (
      <path key={p.initials} d={p.line} stroke="#fff" strokeOpacity=".45" strokeWidth="2" />
    ))}
    {team.map((p) => (
      <Disc key={p.initials} x={p.x} y={p.y} r={36}>
        {p.initials}
      </Disc>
    ))}
    <Disc x={260} y={200} r={54} size={26} on>
      You
    </Disc>
  </>,

  <>
    <path d="M130 200Q260 30 390 200" {...thin} strokeDasharray="4 9" />
    {[[195, 133], [260, 115], [325, 133]].map(([x, y]) => (
      <g key={x} stroke="#fff" strokeOpacity=".5">
        <circle cx={x} cy={y} r="20" fill="#3a1287" />
        <path d={`M${x - 6} ${y - 6}l12 12m0-12l-12 12`} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    ))}
    <rect x="130" y="212" width="206" height="6" rx="3" fill="#fff" filter="url(#why-glow)" />
    <Disc x={120} y={215} r={56} size={26} on>
      You
    </Disc>
    <Disc x={400} y={215} r={64}>
      Developer
    </Disc>
  </>,

  <>
    <rect x="90" y="60" width="340" height="280" rx="26" {...glass} />
    {[[114, 84, 140, 70], [114, 168, 66, 148], [270, 84, 136, 148], [194, 246, 212, 70]].map(([x, y, w, h]) => (
      <rect key={`${x} ${y}`} x={x} y={y} width={w} height={h} rx="14" fill="#fff" fillOpacity=".2" />
    ))}
    <g transform="rotate(-9 230 200)">
      <rect x="206" y="180" width="66" height="66" rx="14" fill="#fff" filter="url(#why-glow)" />
      <path d="M226 213l9 9 18-19" fill="none" stroke="#5416b5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>,

  <>
    {[60, 92, 84, 130, 168, 220].map((h, i) => (
      <rect key={h} x={92 + i * 58} y={330 - h} width="40" height={h} rx="12" {...glass} />
    ))}
    <path d="M112 240C170 200 190 220 230 205S330 130 402 72" {...bright} />
    <circle cx="402" cy="72" r="13" fill="#fff" filter="url(#why-glow)" />
  </>,

  <>
    <circle cx="260" cy="200" r="122" {...thin} />
    <path d="M260 78A122 122 0 1 1 145 159M160 180l-15-21-20 15" {...bright} />
    <Pill x={260} y={78} w={128} h={46} size={19} on>
      Launch
    </Pill>
    <Pill x={382} y={200} w={104} h={42} size={17}>
      Update
    </Pill>
    <Pill x={260} y={322} w={104} h={42} size={17}>
      Monitor
    </Pill>
    <Disc x={260} y={200} r={54} size={22}>
      Scale
    </Disc>
  </>,

  <>
    <path d="M260 56L420 134H100Z" strokeLinejoin="round" {...glass} />
    <rect x="100" y="146" width="320" height="22" rx="6" {...glass} />
    {[122, 186, 302, 366].map((x) => (
      <rect key={x} x={x} y="178" width="32" height="128" rx="8" {...glass} />
    ))}
    <rect x="86" y="316" width="348" height="26" rx="8" {...glass} />
    <path d="M260 168l54 18v44c0 40-24 64-54 78c-30-14-54-38-54-78v-44Z" fill="#fff" filter="url(#why-glow)" />
    <path d="M236 236l17 17 32-34" fill="none" stroke="#5416b5" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </>,

  <>
    <circle cx="260" cy="200" r="142" {...glass} />
    <ellipse cx="260" cy="200" rx="50" ry="142" {...thin} />
    <ellipse cx="260" cy="200" rx="100" ry="142" {...thin} />
    <path d="M136 130H384M118 200H402M136 270H384" {...thin} />
    <path d="M330 236Q268 96 190 176" {...bright} />
    <circle cx="330" cy="236" r="11" fill="#fff" />
    <circle cx="190" cy="176" r="11" fill="#fff" />
    <Pill x={330} y={274} w={76} h={36} size={17} on>
      India
    </Pill>
    <Pill x={190} y={214} w={76} h={36} size={17} on>
      UAE
    </Pill>
  </>,
];
