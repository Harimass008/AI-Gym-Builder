import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowTrendUp } from '@fortawesome/free-solid-svg-icons';
import { PROGRESS_DATA } from '../data/gymData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg p-3" style={{ background: '#1a1a1a', border: '1px solid #333' }}>
        <p className="font-mono text-xs mb-2" style={{ color: '#888' }}>{label}</p>
        {payload.map(p => (
          <p key={p.name} className="font-mono text-xs" style={{ color: p.color }}>{p.name}: {p.value}kg</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Progress() {
  const latest = PROGRESS_DATA[PROGRESS_DATA.length - 1];
  const first = PROGRESS_DATA[0];

  const gains = [
    { label: 'Bench Press', start: first.bench, end: latest.bench, color: '#c8f135' },
    { label: 'Squat', start: first.squat, end: latest.squat, color: '#ff7b35' },
    { label: 'Deadlift', start: first.deadlift, end: latest.deadlift, color: '#ff3d3d' },
    { label: 'Bodyweight', start: first.weight, end: latest.weight, color: '#a78bfa' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.15em' }}>ANALYTICS</p>
        <h1 className="font-display text-5xl">YOUR PROGRESS</h1>
        <p style={{ color: '#666', marginTop: '6px' }}>8 weeks of data — keep pushing</p>
      </div>

      {/* Gain Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {gains.map(g => (
          <div key={g.label} className="card-dark rounded-xl p-4">
            <p className="font-mono text-xs mb-2" style={{ color: '#555' }}>{g.label.toUpperCase()}</p>
            <p className="font-display text-3xl" style={{ color: g.color }}>{g.end}kg</p>
            <p className="font-mono text-xs mt-1" style={{ color: '#888' }}>
              +{(g.end - g.start).toFixed(1)}kg <span style={{ color: '#444' }}>since W1</span>
            </p>
            <div className="progress-bar mt-2">
              <div className="progress-fill" style={{ width: `${Math.min(((g.end - g.start) / g.end) * 100 * 3, 100)}%`, background: g.color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Strength Chart */}
      <div className="card-dark rounded-2xl p-5">
        <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.1em' }}>STRENGTH PROGRESSION</p>
        <h2 className="font-display text-2xl mb-4">BIG 3 LIFTS — 8 WEEKS</h2>
        <div style={{ height: '280px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={PROGRESS_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
              <XAxis dataKey="week" stroke="#444" tick={{ fill: '#666', fontSize: 11, fontFamily: 'Space Mono' }} />
              <YAxis stroke="#444" tick={{ fill: '#666', fontSize: 11, fontFamily: 'Space Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="bench" stroke="#c8f135" strokeWidth={2.5} dot={{ fill: '#c8f135', r: 4 }} name="Bench" />
              <Line type="monotone" dataKey="squat" stroke="#ff7b35" strokeWidth={2.5} dot={{ fill: '#ff7b35', r: 4 }} name="Squat" />
              <Line type="monotone" dataKey="deadlift" stroke="#ff3d3d" strokeWidth={2.5} dot={{ fill: '#ff3d3d', r: 4 }} name="Deadlift" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weight Chart */}
      <div className="card-dark rounded-2xl p-5">
        <p className="font-mono text-xs mb-1" style={{ color: '#a78bfa', letterSpacing: '0.1em' }}>BODY COMPOSITION</p>
        <h2 className="font-display text-2xl mb-4">BODYWEIGHT TREND</h2>
        <div style={{ height: '200px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={PROGRESS_DATA}>
              <defs>
                <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
              <XAxis dataKey="week" stroke="#444" tick={{ fill: '#666', fontSize: 11, fontFamily: 'Space Mono' }} />
              <YAxis stroke="#444" tick={{ fill: '#666', fontSize: 11, fontFamily: 'Space Mono' }} domain={['auto', 'auto']} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="weight" stroke="#a78bfa" strokeWidth={2.5} fill="url(#weightGrad)" name="Weight" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
