// Draws the ```chart blocks the assistant sends. The model only gives numbers;
// positions are worked out here, so the chart always matches the values.

type Series = { name: string; values: (number | null)[] };
type ChartSpec = { type: "bar" | "line"; title?: string; labels: string[]; series: Series[] };

const MAX_POINTS = 24;
const MAX_SERIES = 5;
// The first colour follows the theme; the rest stay readable in light and dark mode.
const COLORS = ["hsl(var(--primary))", "#c2410c", "#2563eb", "#15803d", "#9333ea"];

function isValue(value: unknown): value is number | null {
  return value === null || (typeof value === "number" && Number.isFinite(value));
}

/** Parse and check a chart block. Returns null if anything is off. */
export function parseChart(source: string): ChartSpec | null {
  let raw: unknown;
  try {
    raw = JSON.parse(source);
  } catch {
    return null;
  }
  if (typeof raw !== "object" || raw === null) return null;
  const spec = raw as Record<string, unknown>;
  const { labels } = spec;
  if (
    !Array.isArray(labels) ||
    labels.length === 0 ||
    labels.length > MAX_POINTS ||
    !labels.every((label) => typeof label === "string" && label.length <= 30)
  ) {
    return null;
  }
  const rawSeries: unknown[] = Array.isArray(spec.series)
    ? spec.series
    : [{ name: "", values: spec.values }];
  if (rawSeries.length === 0 || rawSeries.length > MAX_SERIES) return null;
  const series: Series[] = [];
  for (const item of rawSeries) {
    const { name, values } = (item ?? {}) as Record<string, unknown>;
    if (
      typeof name !== "string" ||
      !Array.isArray(values) ||
      values.length !== labels.length ||
      !values.every(isValue)
    ) {
      return null;
    }
    series.push({ name: name.slice(0, 40), values });
  }
  if (!series.some((s) => s.values.some((v) => v !== null))) return null;
  return {
    type: spec.type === "line" ? "line" : "bar",
    title: typeof spec.title === "string" ? spec.title.slice(0, 80) : undefined,
    labels: labels as string[],
    series,
  };
}

function scale(spec: ChartSpec): { min: number; max: number; step: number } {
  const values = spec.series.flatMap((s) => s.values).filter((v): v is number => v !== null);
  const high = Math.max(...values);
  const low = Math.min(...values);
  // GPAs: bars start at 0 out of 10; lines zoom in so the trend is visible.
  if (high <= 10 && low >= 0) {
    if (spec.type === "bar") return { min: 0, max: 10, step: 2 };
    const min = Math.max(0, Math.floor(low) - 1);
    const max = Math.min(10, Math.ceil(high) + (Math.ceil(high) === high ? 1 : 0));
    return { min, max: Math.max(max, min + 1), step: max - min > 4 ? 2 : 1 };
  }
  const min = Math.min(0, low);
  const rough = (high - min) / 5;
  const magnitude = 10 ** Math.floor(Math.log10(rough || 1));
  const step = [1, 2, 5, 10].map((m) => m * magnitude).find((s) => s >= rough) ?? rough;
  return { min, max: Math.ceil(high / step) * step || step, step };
}

const W = 640;
const H = 300;
const PAD = { top: 24, right: 16, bottom: 36, left: 40 };

function ChartSvg({ spec }: { spec: ChartSpec }) {
  const { min, max, step } = scale(spec);
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const slot = plotW / spec.labels.length;
  const y = (value: number) => PAD.top + plotH - ((value - min) / (max - min)) * plotH;
  const ticks: number[] = [];
  for (let t = min; t <= max + 1e-9; t += step) ticks.push(Number(t.toFixed(4)));
  const single = spec.series.length === 1;
  const showValues = spec.labels.length * spec.series.length <= 16;
  const barW = Math.min(48, (slot * 0.7) / spec.series.length);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full text-foreground" aria-hidden="true">
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={y(t)}
            y2={y(t)}
            stroke="currentColor"
            strokeOpacity={t === min ? 0.6 : 0.12}
          />
          <text x={PAD.left - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="currentColor" fillOpacity="0.7">
            {t}
          </text>
        </g>
      ))}
      {spec.labels.map((label, i) => (
        <text
          key={label + i}
          x={PAD.left + slot * (i + 0.5)}
          y={H - PAD.bottom + 18}
          textAnchor="middle"
          fontSize="11"
          fill="currentColor"
          fillOpacity="0.8"
        >
          {label}
        </text>
      ))}

      {spec.type === "bar"
        ? spec.series.map((s, si) =>
            s.values.map((v, i) => {
              if (v === null) return null;
              const x = PAD.left + slot * (i + 0.5) - (barW * spec.series.length) / 2 + barW * si;
              const top = y(Math.max(v, min));
              return (
                <g key={`${si}-${i}`}>
                  <rect x={x} y={top} width={barW - 2} height={y(min) - top} fill={COLORS[si]} />
                  {showValues && (
                    <text x={x + (barW - 2) / 2} y={top - 5} textAnchor="middle" fontSize="11" fill="currentColor">
                      {v}
                    </text>
                  )}
                </g>
              );
            }),
          )
        : spec.series.map((s, si) => {
            const points = s.values
              .map((v, i) => (v === null ? null : { x: PAD.left + slot * (i + 0.5), y: y(v), v }))
              .filter((p): p is { x: number; y: number; v: number } => p !== null);
            return (
              <g key={si}>
                <polyline
                  points={points.map((p) => `${p.x},${p.y}`).join(" ")}
                  fill="none"
                  stroke={COLORS[si]}
                  strokeWidth="2.5"
                />
                {points.map((p) => (
                  <g key={p.x}>
                    <circle cx={p.x} cy={p.y} r="4" fill={COLORS[si]} />
                    {(single || showValues) && (
                      <text x={p.x} y={p.y - 9} textAnchor="middle" fontSize="11" fill="currentColor">
                        {p.v}
                      </text>
                    )}
                  </g>
                ))}
              </g>
            );
          })}
    </svg>
  );
}

export default function Chart({ source, streaming }: { source: string; streaming: boolean }) {
  const spec = parseChart(source);
  if (!spec) {
    return (
      <p className="my-3 border border-dashed border-border p-3 text-xs text-muted-foreground">
        {streaming ? "Drawing chart…" : "This chart couldn't be drawn."}
      </p>
    );
  }
  return (
    <figure className="relative my-3 border border-border p-3">
      {spec.title && <figcaption className="mb-2 text-sm font-semibold">{spec.title}</figcaption>}
      {spec.series.length > 1 && (
        <ul className="mb-2 flex flex-wrap gap-3 text-xs">
          {spec.series.map((s, i) => (
            <li key={s.name + i} className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5" style={{ background: COLORS[i] }} />
              {s.name}
            </li>
          ))}
        </ul>
      )}
      <ChartSvg spec={spec} />
      {/* The same numbers for screen readers. */}
      <table className="sr-only">
        <caption>{spec.title ?? "Chart"}</caption>
        <thead>
          <tr>
            <th scope="col">Label</th>
            {spec.series.map((s, i) => (
              <th key={i} scope="col">
                {s.name || "Value"}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {spec.labels.map((label, i) => (
            <tr key={label + i}>
              <th scope="row">{label}</th>
              {spec.series.map((s, si) => (
                <td key={si}>{s.values[i] ?? "—"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
