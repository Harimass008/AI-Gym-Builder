import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faCalendar, faBoltLightning as faLightning, faChevronDown, faChevronUp, faDumbbell, faBullseye } from '@fortawesome/free-solid-svg-icons';
import { WORKOUT_PLANS, EXERCISES } from '../data/gymData';

export default function Workouts() {
  const [expanded, setExpanded] = useState(null);
  const [activeDay, setActiveDay] = useState({});

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.15em' }}>PROGRAMS</p>
        <h1 className="font-display text-5xl">WORKOUT PLANS</h1>
        <p style={{ color: '#666', marginTop: '6px' }}>Science-backed programs for every goal</p>
      </div>

      <div className="space-y-4">
        {WORKOUT_PLANS.map((plan) => (
          <div key={plan.id} className="card-dark rounded-2xl overflow-hidden">
            {/* Plan Header */}
            <div
              className="p-5 cursor-pointer flex items-start justify-between"
              onClick={() => setExpanded(expanded === plan.id ? null : plan.id)}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${plan.color}18`, border: `1px solid ${plan.color}40` }}>
                  <FontAwesomeIcon icon={plan.faIcon} size="2x" color={plan.color} />
                </div>
                <div>
                  <h2 className="font-display text-2xl" style={{ color: plan.color }}>{plan.name}</h2>
                  <p className="text-sm mb-2" style={{ color: '#888' }}>{plan.description}</p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { icon: faBullseye, label: plan.goal },
                      { icon: faClock, label: plan.duration },
                      { icon: faCalendar, label: `${plan.daysPerWeek} days/week` },
                      { icon: faLightning, label: plan.level },
                    ].map(({ icon, label }) => (
                      <div key={label} className="flex items-center gap-1">
                        <FontAwesomeIcon icon={icon} size="xs" color="#555" />
                        <span className="font-mono text-xs" style={{ color: '#666' }}>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="neon-btn px-4 py-2 rounded-lg text-xs" style={{ background: plan.color }}>
                  START
                </button>
                {expanded === plan.id ? <FontAwesomeIcon icon={faChevronUp} color="#555" /> : <FontAwesomeIcon icon={faChevronDown} color="#555" />}
              </div>
            </div>

            {/* Expanded Schedule */}
            {expanded === plan.id && (
              <div style={{ borderTop: '1px solid #1a1a1a' }}>
                <div className="flex overflow-x-auto px-5 pt-4 gap-2 pb-2">
                  {plan.schedule.map((s, i) => (
                    <button
                      key={s.day}
                      onClick={() => setActiveDay(prev => ({ ...prev, [plan.id]: i }))}
                      className="flex-shrink-0 px-4 py-2 rounded-lg font-mono text-xs transition-all"
                      style={{
                        background: (activeDay[plan.id] ?? 0) === i ? plan.color : '#1a1a1a',
                        color: (activeDay[plan.id] ?? 0) === i ? '#0a0a0a' : '#666',
                        border: `1px solid ${(activeDay[plan.id] ?? 0) === i ? plan.color : '#2a2a2a'}`,
                      }}
                    >
                      {s.day.slice(0, 3).toUpperCase()}
                    </button>
                  ))}
                </div>

                {(() => {
                  const dayData = plan.schedule[activeDay[plan.id] ?? 0];
                  return (
                    <div className="p-5">
                      <p className="font-display text-xl mb-3" style={{ color: plan.color }}>{dayData.focus}</p>
                      <div className="grid md:grid-cols-2 gap-3">
                        {dayData.exercises.map((exId, idx) => {
                          const ex = EXERCISES.find(e => e.id === exId);
                          if (!ex) return null;
                          return (
                            <div key={exId} className="flex gap-3 p-3 rounded-xl" style={{ background: '#151515' }}>
                              <span className="font-mono text-xs w-5 mt-0.5" style={{ color: '#444' }}>{idx + 1}</span>
                              <span className="text-xl"><FontAwesomeIcon icon={ex.faIcon} color={ex.color} size="lg" /></span>
                              <div className="flex-1">
                                <p className="text-sm font-medium">{ex.name}</p>
                                <p className="font-mono text-xs" style={{ color: '#666' }}>{ex.sets}×{ex.reps} · {ex.rest} rest</p>
                              </div>
                              <div className="text-right">
                                <p className="font-mono text-xs" style={{ color: plan.color }}>{ex.calories}cal</p>
                                <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: '#1a1a1a', color: '#555', fontSize: '9px' }}>{ex.level}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
