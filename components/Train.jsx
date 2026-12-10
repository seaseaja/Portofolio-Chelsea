// Side view of a commuter train. It is drawn heading right and mirrored by default, so the
// cab and headlight lead on the LEFT and the train travels right-to-left; facing="right" keeps
// the drawing as is (used where the train travels left-to-right).
const CAR = 260;
const cars = 6;

function Carriage({ x, cab, tail }) {
  return <g transform={`translate(${x} 0)`}>
    {cab
      ? <path d={`M0 10 H${CAR - 62} Q${CAR - 18} 12 ${CAR - 4} 52 L${CAR} 86 H0 Z`} className="t-body" />
      : tail
        ? <path d={`M24 10 H${CAR - 6} V86 H6 Q0 86 0 78 V30 Q0 12 24 10 Z`} className="t-body" />
        : <rect x="0" y="10" width={CAR - 6} height="76" rx="8" className="t-body" />}
    <rect x="0" y="62" width={cab ? CAR : CAR - 6} height="7" className="t-stripe" />
    {Array.from({ length: cab ? 3 : 5 }, (_, i) => (
      <rect key={i} x={16 + i * 46} y="22" width="34" height="28" rx="4" className="t-window" style={{ '--i': (x / CAR + i) % 7 }} />
    ))}
    {cab && <path d={`M${CAR - 58} 20 H${CAR - 32} Q${CAR - 16} 26 ${CAR - 11} 46 H${CAR - 58} Z`} className="t-window t-cabglass" />}
    <rect x={cab ? 168 : CAR / 2 - 12} y="20" width="22" height="60" rx="3" className="t-door" />
    <circle cx="40" cy="92" r="9" className="t-wheel" /><circle cx="70" cy="92" r="9" className="t-wheel" />
    <circle cx={CAR - 76} cy="92" r="9" className="t-wheel" /><circle cx={CAR - 46} cy="92" r="9" className="t-wheel" />
    {tail && <rect x="1" y="66" width="7" height="10" rx="2" className="t-tail" />}
    {!cab && <path d={`M${CAR / 2 - 30} 10 L${CAR / 2 - 10} -14 L${CAR / 2 + 18} -14`} className="t-panto" />}
  </g>;
}

export const TRAIN_WIDTH = CAR * cars;

export default function Train({ className = '', facing = 'left' }) {
  const left = facing === 'left';
  return <svg className={`train ${className}`} viewBox={left ? `-260 -20 ${TRAIN_WIDTH + 270} 120` : `-10 -20 ${TRAIN_WIDTH + 260} 120`} aria-hidden="true">
    <defs>
      <linearGradient id="beam" x1="0" x2="1">
        <stop offset="0" stopColor="#fff3c9" stopOpacity=".75" /><stop offset="1" stopColor="#fff3c9" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g transform={left ? `translate(${TRAIN_WIDTH} 0) scale(-1 1)` : undefined}>
      <path d={`M${TRAIN_WIDTH - 2} 70 L${TRAIN_WIDTH + 250} 40 L${TRAIN_WIDTH + 250} 104 Z`} fill="url(#beam)" className="t-beam" />
      {Array.from({ length: cars }, (_, i) => <Carriage key={i} x={i * CAR} cab={i === cars - 1} tail={i === 0} />)}
      <circle cx={TRAIN_WIDTH - 6} cy="72" r="5" className="t-lamp" />
    </g>
  </svg>;
}
