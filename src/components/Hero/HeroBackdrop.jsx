import { useId } from 'react';
import { brand } from '../../config/site';
import { LogoMark } from '../Logo/Logo';
import './HeroBackdrop.css';

/*
 * Hero visual layer. With `image` it shows that photograph; without one it draws an
 * atmospheric arena in SVG. Both share the same frame, fades and haze, so swapping is config-only.
 */
export function HeroBackdrop({ image }) {
  return (
    <div className={`backdrop${image ? ' backdrop--photo' : ''}`} aria-hidden="true">
      <div className="backdrop__haze" />
      {!image && <div className="backdrop__streaks" />}
      <div className="backdrop__visual" data-reveal="visual">
        <div className="backdrop__parallax" data-parallax>
          {image ? <HeroPhoto image={image} /> : <ArenaScene />}
        </div>
      </div>
    </div>
  );
}

function HeroPhoto({ image }) {
  return (
    <picture>
      {image.sources?.map((source) => (
        <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={source.sizes} />
      ))}
      <img
        className="backdrop__photo"
        src={image.src}
        width={image.width}
        height={image.height}
        alt=""
        fetchPriority="high"
        style={{
          '--photo-pos': image.position?.desktop,
          '--photo-pos-mobile': image.position?.mobile,
        }}
      />
    </picture>
  );
}

/* ---------- Illustrated arena (one-point perspective) ---------- */

const W = 1200;
const H = 800;
const VP = [700, 300]; // vanishing point
const toward = ([x, y], t) => [x + (VP[0] - x) * t, y + (VP[1] - y) * t];
const pts = (...points) => points.map((p) => p.join(',')).join(' ');

const DEPTH = 0.62; // where the back wall sits
const wallTL = toward([0, 0], DEPTH);
const wallTR = toward([W, 0], DEPTH);
const wallBR = toward([W, H], DEPTH);
const wallBL = toward([0, H], DEPTH);

// Ceiling neon: strips running into the room, plus angled cross-links between them.
const runs = [90, 360, 980, 1150].map((x) => [toward([x, 0], 0.04), toward([x, 0], 0.6)]);
const links = [
  [toward([90, 0], 0.18), toward([360, 0], 0.42)],
  [toward([360, 0], 0.42), toward([980, 0], 0.3)],
  [toward([980, 0], 0.3), toward([1150, 0], 0.5)],
  [toward([360, 0], 0.12), toward([980, 0], 0.08)],
];
const cyanRuns = [[toward([620, 0], 0.06), toward([620, 0], 0.58)]];

// Floor grid, clipped to the floor plane.
const floorRays = Array.from({ length: 15 }, (_, i) => -300 + i * 130);
const floorRungs = [0.08, 0.2, 0.34, 0.47, 0.57];

// Gaming stations: a row of desks facing the back wall, like a LAN floor. `t` is depth (0 = viewer).
// Add rows here for a fuller floor; nearer ones sit behind the countdown card on desktop.
const rows = [
  { t: 0.42, count: 7 },
];
const DESK_Y = 620; // desk-front height before perspective

function rowLayout({ t, count }) {
  const k = 1 - t;
  const y = toward([0, DESK_Y], t)[1];
  const step = 250 * k;
  const xs = Array.from({ length: count }, (_, i) => VP[0] + (i - (count - 1) / 2) * step);
  return { k, y, step, xs };
}

function Station({ x, y, k, gradient }) {
  const mw = 170 * k;
  const mh = 100 * k;
  const mx = x - mw / 2 - 20 * k;
  const my = y - 18 * k - mh;
  const tx = mx + mw + 10 * k;
  const tw = 34 * k;
  const th = 112 * k;
  return (
    <g>
      <rect x={mx + mw / 2 - 5 * k} y={y - 18 * k} width={10 * k} height={18 * k} fill="#150b2c" />
      <rect x={mx} y={my} width={mw} height={mh} rx={5 * k} fill="#0c0618" stroke="#2c1754" strokeWidth={2.5 * k} />
      <rect x={mx + 4 * k} y={my + 4 * k} width={mw - 8 * k} height={mh - 8 * k} rx={3 * k} fill={`url(#${gradient})`} />
      <rect x={tx} y={y - th} width={tw} height={th} rx={3 * k} fill="#0b0617" stroke="#3a1d6e" strokeWidth={1.8 * k} />
      <circle cx={tx + tw / 2} cy={y - th * 0.72} r={10 * k} fill="none" stroke="#3ad6ff" strokeWidth={2.6 * k} />
      <circle cx={tx + tw / 2} cy={y - th * 0.4} r={10 * k} fill="none" stroke="#d24dff" strokeWidth={2.6 * k} />
    </g>
  );
}

function ArenaScene() {
  const uid = useId();
  const id = (name) => `${uid}${name}`;

  const neon = (
    <>
      {runs.map(([a, b], i) => <line key={`r${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />)}
      {links.map(([a, b], i) => <line key={`l${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />)}
      <polyline points={pts(wallTL, wallTR)} />
    </>
  );

  return (
    <svg className="scene" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id('ceil')} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#0a0616" />
          <stop offset="1" stopColor="#1a0d36" />
        </linearGradient>
        <linearGradient id={id('floor')} x1="0" y1="1" x2="0" y2="0">
          <stop stopColor="#05030b" />
          <stop offset="1" stopColor="#140a2b" />
        </linearGradient>
        <radialGradient id={id('wall')} cx="0.5" cy="0.45" r="0.7">
          <stop stopColor="#2a1356" />
          <stop offset="0.6" stopColor="#140a2c" />
          <stop offset="1" stopColor="#0b0619" />
        </radialGradient>
        <linearGradient id={id('screenA')} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d9b3ff" />
          <stop offset="0.35" stopColor="#9b3cff" />
          <stop offset="1" stopColor="#2a0d63" />
        </linearGradient>
        <linearGradient id={id('screenB')} x1="1" y1="0" x2="0" y2="1">
          <stop stopColor="#7fe6ff" />
          <stop offset="0.4" stopColor="#7d3cff" />
          <stop offset="1" stopColor="#1c0b45" />
        </linearGradient>
        <filter id={id('glow')} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={id('soft')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <clipPath id={id('floorClip')}>
          <polygon points={pts([0, H], wallBL, wallBR, [W, H])} />
        </clipPath>
      </defs>

      {/* Room planes */}
      <polygon points={pts([0, 0], [W, 0], wallTR, wallTL)} fill={`url(#${id('ceil')})`} />
      <polygon points={pts([0, 0], wallTL, wallBL, [0, H])} fill="#0b0619" />
      <polygon points={pts([W, 0], [W, H], wallBR, wallTR)} fill="#0b0619" />
      <polygon points={pts([0, H], wallBL, wallBR, [W, H])} fill={`url(#${id('floor')})`} />
      <polygon points={pts(wallTL, wallTR, wallBR, wallBL)} fill={`url(#${id('wall')})`} />

      {/* Floor grid */}
      <g clipPath={`url(#${id('floorClip')})`} stroke="#8b2cf5" strokeWidth="1.2" opacity="0.28">
        {floorRays.map((x) => <line key={x} x1={x} y1={H} x2={VP[0]} y2={VP[1]} />)}
        {floorRungs.map((t) => {
          const [, y] = toward([0, H], t);
          return <line key={t} x1="0" y1={y} x2={W} y2={y} />;
        })}
      </g>

      {/* Wall sign */}
      <ellipse cx={VP[0]} cy={VP[1] - 10} rx="190" ry="90" fill="#8b2cf5" opacity="0.35" filter={`url(#${id('soft')})`} />
      <g className="scene__sign">
        <LogoMark x={VP[0] - 168} y={VP[1] - 52} width="96" height="80" />
        <text x={VP[0] - 58} y={VP[1] + 6} className="scene__wordmark">{brand.name}</text>
        <text x={VP[0] - 56} y={VP[1] + 34} className="scene__tagline">{brand.tagline}</text>
      </g>

      {/* LED strips where the floor meets the side walls */}
      {[[[0, H], wallBL], [[W, H], wallBR]].map(([a, b], i) => (
        <g key={i}>
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#d24dff" strokeWidth="10" opacity="0.45" filter={`url(#${id('glow')})`} />
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#e7b8ff" strokeWidth="2" />
        </g>
      ))}

      {/* Station rows, far to near so nearer rows overlap */}
      {rows.map((row, r) => {
        const { k, y, step, xs } = rowLayout(row);
        const deskX = xs[0] - step / 2;
        const deskW = xs.length * step;
        return (
          <g key={row.t}>
            <ellipse cx={VP[0]} cy={y - 70 * k} rx={deskW / 2} ry={60 * k} fill="#9b3cff" opacity="0.35" filter={`url(#${id('soft')})`} />
            {xs.map((x, i) => (
              <Station key={x} x={x} y={y} k={k} gradient={id((i + r) % 2 ? 'screenA' : 'screenB')} />
            ))}
            <rect x={deskX} y={y} width={deskW} height={14 * k} fill="#120a26" />
            <line x1={deskX} y1={y} x2={deskX + deskW} y2={y} stroke="#d24dff" strokeWidth={10 * k} opacity="0.5" filter={`url(#${id('glow')})`} />
            <line x1={deskX} y1={y} x2={deskX + deskW} y2={y} stroke="#e7b8ff" strokeWidth={2 * k} />
          </g>
        );
      })}

      {/* Ceiling neon: blurred bloom under crisp tubes */}
      <g className="scene__neon" fill="none" strokeLinecap="round">
        <g stroke="#b04dff" strokeWidth="12" opacity="0.7" filter={`url(#${id('glow')})`}>{neon}</g>
        <g stroke="#ecd4ff" strokeWidth="3">{neon}</g>
        <g className="scene__cyan">
          {cyanRuns.map(([a, b], i) => (
            <g key={i}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#3ad6ff" strokeWidth="12" opacity="0.6" filter={`url(#${id('glow')})`} />
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#c9f5ff" strokeWidth="3" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
