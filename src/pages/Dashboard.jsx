import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFire, faDumbbell, faBullseye, faBoltLightning as faLightning, faChevronRight, faClock } from '@fortawesome/free-solid-svg-icons';
import { WORKOUT_PLANS, EXERCISES, PROGRESS_DATA } from '../data/gymData';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

const stats = [
  { label: 'Calories Today', value: '3,124', unit: 'kcal', icon: faFire, color: '#ff7b35', progress: 78 },
  { label: 'Workouts Done', value: '47', unit: 'total', icon: faDumbbell, color: '#c8f135', progress: 90 },
  { label: 'Goal Progress', value: '65', unit: '%', icon: faBullseye, color: '#ff3d3d', progress: 65 },
  { label: 'Streak', value: '12', unit: 'days', icon: faLightning, color: '#c8f135', progress: 80 },
];

const todayWorkout = WORKOUT_PLANS[0].schedule[0];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6 max-w-6xl">
      {/* Header */}
      <div className="animate-fadeUp">
        <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.15em' }}>MONDAY — WEEK 8</p>
        <h1 className="font-display text-5xl" style={{ color: '#f0f0f0', letterSpacing: '0.03em' }}>GOOD MORNING, <span style={{ color: '#c8f135' }}>ATHLETE.</span></h1>
        <p style={{ color: '#666', marginTop: '6px' }}>You're on a 12-day streak. Don't break it today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={s.label} className="card-dark rounded-xl p-4" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="flex items-start justify-between mb-3">
              <div className="rounded-lg p-2" style={{ background: `${s.color}15` }}>
                <FontAwesomeIcon icon={s.icon} color={s.color} size="lg" />
              </div>
              <span className="font-mono text-xs" style={{ color: '#444' }}>{s.progress}%</span>
            </div>
            <p className="font-display text-3xl" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-1" style={{ color: '#666' }}>{s.label}</p>
            <div className="progress-bar mt-2">
              <div className="progress-fill" style={{ width: `${s.progress}%`, background: s.color }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Today's Workout */}
        <div className="lg:col-span-2 card-dark rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.1em' }}>TODAY'S SESSION</p>
              <h2 className="font-display text-2xl">{todayWorkout.focus}</h2>
            </div>
            <span className="font-mono text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(200,241,53,0.1)', color: '#c8f135', border: '1px solid rgba(200,241,53,0.3)' }}>
              DAY 1 / 5
            </span>
          </div>

          <div className="space-y-2">
            {todayWorkout.exercises.slice(0, 4).map((exId, idx) => {
              const ex = EXERCISES.find(e => e.id === exId);
              if (!ex) return null;
              return (
                <div key={exId} className="flex items-center gap-4 p-3 rounded-lg" style={{ background: '#1a1a1a' }}>
                  <span className="font-mono text-xs w-5" style={{ color: '#444' }}>{String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-lg">{ex.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{ex.name}</p>
                    <p className="text-xs" style={{ color: '#666' }}>{ex.sets} sets × {ex.reps}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs" style={{ color: '#c8f135' }}>{ex.calories} kcal</p>
                    <p className="font-mono text-xs" style={{ color: '#444' }}>{ex.rest} rest</p>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="neon-btn w-full mt-4 py-3 rounded-lg text-sm flex items-center justify-center gap-2">
            <FontAwesomeIcon icon={faLightning} /> START WORKOUT
          </button>
        </div>

        {/* Progress Sparkline */}
        <div className="card-dark rounded-xl p-5">
          <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.1em' }}>STRENGTH CURVE</p>
          <h2 className="font-display text-2xl mb-4">8 WEEKS</h2>

          <div style={{ height: '120px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={PROGRESS_DATA}>
                <Line type="monotone" dataKey="bench" stroke="#c8f135" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="squat" stroke="#ff7b35" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="deadlift" stroke="#ff3d3d" strokeWidth={2} dot={false} />
                <Tooltip
                  contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', fontSize: '11px' }}
                  labelStyle={{ color: '#888' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 mt-4">
            {[
              { label: 'Bench Press', val: '+17.5kg', color: '#c8f135' },
              { label: 'Squat', val: '+20kg', color: '#ff7b35' },
              { label: 'Deadlift', val: '+27.5kg', color: '#ff3d3d' },
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                  <span className="text-xs" style={{ color: '#888' }}>{item.label}</span>
                </div>
                <span className="font-mono text-xs" style={{ color: item.color }}>{item.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: '💧', title: 'Hydration', tip: 'Drink 500ml water 30 min before training. Dehydration kills performance by up to 20%.', tag: 'Performance' },
          { icon: '😴', title: 'Sleep', tip: 'You\'re recovering from leg day. Prioritize 8h sleep — GH peaks in deep sleep stages.', tag: 'Recovery' },
          { icon: '📊', title: 'Macro Check', tip: 'You\'re 40g short on protein today. Add a shake or cottage cheese before bed.', tag: 'Nutrition' },
        ].map(card => (
          <div key={card.title} className="card-dark rounded-xl p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{card.icon}</span>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium text-sm">{card.title}</p>
                  <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: '#1a1a1a', color: '#666', fontSize: '9px' }}>{card.tag}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: '#888' }}>{card.tip}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
