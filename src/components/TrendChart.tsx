import { useRef, useState } from 'react';
import { paperById } from '../data/papers.ts';
import { fmt1, fmtDate } from '../lib/api.ts';
import type { StatsResponse } from '../types.ts';

interface TrendChartProps {
  points: StatsResponse['trend'];
  avg: number | null;
}

export function TrendChart({ points, avg }: TrendChartProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [tipPos, setTipPos] = useState<{ left: number; top: number }>({ left: 0, top: 0 });

  if (!points.length) {
    return <p className="text-sm text-muted">No scored answers yet.</p>;
  }

  const W = 720;
  const H = 240;
  const P = { l: 34, r: 14, t: 14, b: 26 };
  const iw = W - P.l - P.r;
  const ih = H - P.t - P.b;

  const x = (i: number) =>
    P.l + (points.length === 1 ? iw / 2 : (i / (points.length - 1)) * iw);
  const y = (v: number) => P.t + ih - (v / 10) * ih;

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.score).toFixed(1)}`)
    .join(' ');

  function showTip(i: number) {
    setActiveIdx(i);
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const px = (x(i) / W) * rect.width;
    const py = (y(points[i].score) / H) * rect.height;
    const minLeft = Math.min(90, rect.width / 2);
    const maxLeft = Math.max(minLeft, rect.width - 90);
    setTipPos({
      left: Math.min(Math.max(px, minLeft), maxLeft),
      top: py,
    });
  }

  const activePoint = activeIdx != null ? points[activeIdx] : null;

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Score trend over the last ${points.length} answers. Average ${fmt1(avg)} out of 10.`}
        className="w-full h-auto block overflow-visible"
      >
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <g key={v}>
            <line
              x1={P.l}
              x2={W - P.r}
              y1={y(v)}
              y2={y(v)}
              stroke="var(--chart-grid)"
              strokeWidth={1}
            />
            <text
              x={P.l - 8}
              y={y(v) + 4}
              textAnchor="end"
              fill="var(--text-muted)"
              className="font-mono text-[11px]"
            >
              {v}
            </text>
          </g>
        ))}

        {avg != null && (
          <g>
            <line
              x1={P.l}
              x2={W - P.r}
              y1={y(avg)}
              y2={y(avg)}
              stroke="var(--accent)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
            <text
              x={W - P.r}
              y={y(avg) - 6}
              textAnchor="end"
              fill="var(--accent-text)"
              className="font-mono text-[11px]"
            >
              avg {fmt1(avg)}
            </text>
          </g>
        )}

        <path
          d={pathD}
          fill="none"
          stroke="var(--chart-line)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <text x={P.l} y={H - 6} fill="var(--text-muted)" className="font-mono text-[11px]">
          {fmtDate(points[0].at, false)}
        </text>
        <text
          x={W - P.r}
          y={H - 6}
          textAnchor="end"
          fill="var(--text-muted)"
          className="font-mono text-[11px]"
        >
          {fmtDate(points[points.length - 1].at, false)}
        </text>

        {points.map((p, i) => (
          <g key={`${p.questionId}-${i}`}>
            <circle
              cx={x(i)}
              cy={y(p.score)}
              r={activeIdx === i ? 6 : 4}
              fill={activeIdx === i ? 'var(--accent)' : 'var(--chart-line)'}
              stroke="var(--chart-dot-stroke)"
              strokeWidth={2}
              className="transition-all duration-100"
            />
            <circle
              cx={x(i)}
              cy={y(p.score)}
              r={14}
              fill="transparent"
              tabIndex={0}
              className="cursor-pointer outline-none"
              aria-label={`${p.topic}: ${fmt1(p.score)} out of 10 on ${fmtDate(p.at, false)}`}
              onPointerEnter={() => showTip(i)}
              onPointerLeave={() => setActiveIdx(null)}
              onFocus={() => showTip(i)}
              onBlur={() => setActiveIdx(null)}
              onClick={() => {
                if (p.questionId) window.location.hash = `#/practice/${p.questionId}`;
              }}
            />
          </g>
        ))}
      </svg>

      {activePoint && (
        <div
          role="status"
          style={{
            left: `${tipPos.left}px`,
            top: `${tipPos.top}px`,
            transform: 'translate(-50%, calc(-100% - 14px))',
          }}
          className="pointer-events-none absolute z-10 flex min-w-[160px] max-w-[240px] flex-col gap-0.5 rounded-lg bg-ink-solid px-3 py-2 text-xs text-on-ink shadow-lg"
        >
          <strong className="font-mono font-semibold tabular-nums">
            {fmt1(activePoint.score)}/10
          </strong>
          <span className="line-clamp-2 text-[12px] leading-snug">{activePoint.topic}</span>
          <span className="text-[11px] opacity-75">
            {paperById(activePoint.paper)?.short || activePoint.paper} · {fmtDate(activePoint.at)}
          </span>
        </div>
      )}
    </div>
  );
}
