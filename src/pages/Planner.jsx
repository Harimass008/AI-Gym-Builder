import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faTimes } from '@fortawesome/free-solid-svg-icons';
import { EXERCISES } from '../data/gymData';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DEFAULT_PLAN = {
  Monday: ['e1', 'e2', 'e17'],
  Tuesday: ['e5', 'e7', 'e6'],
  Wednesday: [],
  Thursday: ['e12', 'e13', 'e14'],
  Friday: ['e9', 'e10', 'e16'],
  Saturday: ['e19', 'e20'],
  Sunday: [],
};

export default function Planner() {
  const [plan, setPlan] = useState(DEFAULT_PLAN);
  const [adding, setAdding] = useState(null);

  const addEx = (day, exId) => {
    if (!plan[day].includes(exId)) {
      setPlan(p => ({ ...p, [day]: [...p[day], exId] }));
    }
    setAdding(null);
  };

  const removeEx = (day, exId) => {
    setPlan(p => ({ ...p, [day]: p[day].filter(id => id !== exId) }));
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl">
      <div>
        <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.15em' }}>SCHEDULE</p>
        <h1 className="font-display text-5xl">WEEKLY PLANNER</h1>
        <p style={{ color: '#666', marginTop: '6px' }}>Drag exercises to build your perfect week</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {DAYS.map(day => {
          const dayExercises = plan[day].map(id => EXERCISES.find(e => e.id === id)).filter(Boolean);
          const totalCal = dayExercises.reduce((s, e) => s + e.calories, 0);
          const isRest = dayExercises.length === 0;

          return (
            <div key={day} className="card-dark rounded-xl overflow-hidden" style={{ minHeight: '200px' }}>
              <div className="flex items-center justify-between px-4 py-3" style={{ background: '#151515', borderBottom: '1px solid #1a1a1a' }}>
                <div>
                  <p className="font-display text-lg">{day.slice(0, 3).toUpperCase()}</p>
                  {!isRest && <p className="font-mono text-xs" style={{ color: '#c8f135' }}>{totalCal} kcal</p>}
                </div>
                {isRest
                  ? <span className="font-mono text-xs px-2 py-1 rounded" style={{ background: '#1a1a1a', color: '#555' }}>REST</span>
                  : <span className="font-mono text-xs px-2 py-1 rounded" style={{ background: 'rgba(200,241,53,0.1)', color: '#c8f135' }}>{dayExercises.length} exercises</span>
                }
              </div>

              <div className="p-3 space-y-2">
                {dayExercises.map(ex => (
                  <div key={ex.id} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: '#111' }}>
                    <span className="text-base"><FontAwesomeIcon icon={ex.faIcon} color={ex.color} /></span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{ex.name}</p>
                      <p className="font-mono text-xs" style={{ color: '#555' }}>{ex.sets}×{ex.reps}</p>
                    </div>
                    <button onClick={() => removeEx(day, ex.id)} className="p-1 rounded opacity-40 hover:opacity-100 transition-opacity">
                      <FontAwesomeIcon icon={faTimes} color="#ff3d3d" size="xs" />
                    </button>
                  </div>
                ))}

                {adding === day ? (
                  <div className="space-y-1 max-h-48 overflow-y-auto">
                    {EXERCISES.filter(e => !plan[day].includes(e.id)).map(ex => (
                      <button
                        key={ex.id}
                        onClick={() => addEx(day, ex.id)}
                        className="w-full flex items-center gap-2 p-2 rounded-lg text-left transition-all"
                        style={{ background: '#111', border: '1px solid #222' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = '#c8f135'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = '#222'}
                      >
                        <span><FontAwesomeIcon icon={ex.faIcon} color={ex.color} /></span>
                        <div>
                          <p className="text-xs font-medium">{ex.name}</p>
                          <p className="font-mono" style={{ color: '#555', fontSize: '9px' }}>{ex.muscle}</p>
                        </div>
                      </button>
                    ))}
                    <button onClick={() => setAdding(null)} className="w-full py-1 text-xs text-center rounded" style={{ color: '#666' }}>Cancel</button>
                  </div>
                ) : (
                  <button
                    onClick={() => setAdding(day)}
                    className="w-full flex items-center justify-center gap-1 py-2 rounded-lg transition-all"
                    style={{ border: '1px dashed #333', color: '#555' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8f135'; e.currentTarget.style.color = '#c8f135'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#555'; }}
                  >
                    <FontAwesomeIcon icon={faPlus} size="xs" />
                    <span className="text-xs">Add Exercise</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Summary */}
      <div className="card-dark rounded-xl p-5">
        <p className="font-mono text-xs mb-3" style={{ color: '#c8f135', letterSpacing: '0.1em' }}>WEEKLY SUMMARY</p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Training Days', val: Object.values(plan).filter(d => d.length > 0).length, unit: '/ 7', color: '#c8f135' },
            { label: 'Total Exercises', val: Object.values(plan).flat().length, unit: 'exercises', color: '#ff7b35' },
            { label: 'Est. Calories', val: Object.values(plan).flat().reduce((s, id) => { const ex = EXERCISES.find(e => e.id === id); return s + (ex?.calories || 0); }, 0).toLocaleString(), unit: 'kcal', color: '#ff3d3d' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl" style={{ color: s.color }}>{s.val}</p>
              <p className="font-mono text-xs" style={{ color: '#666' }}>{s.unit}</p>
              <p className="text-xs mt-1" style={{ color: '#444' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
