/** Fixed backdrop for every page: two soft light beams and a faint field of code glyphs. Pure decoration. */

// Deterministic so the server and browser render the same characters.
function glyphs(rows: number, cols: number) {
  const set = "01ABCDEFGHJKLMNPQRSTUVWXYZ{}<>/=+*#%&$@";
  let seed = 20261130;
  const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  let out = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) out += rand() < 0.55 ? " " : set[Math.floor(rand() * set.length)];
    out += "\n";
  }
  return out;
}

const field = glyphs(60, 120);

export function Atmosphere() {
  return (
    <div aria-hidden className="atmo">
      <div className="atmo-beam" />
      <div className="atmo-beam b2" />
      <div className="atmo-glyphs">{field}</div>
    </div>
  );
}
