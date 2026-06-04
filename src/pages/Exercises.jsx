import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faFilter } from '@fortawesome/free-solid-svg-icons';
import { EXERCISES, MUSCLE_GROUPS, EQUIPMENT_TYPES, LEVELS } from '../data/gymData';

const levelColors = { Beginner: '#c8f135', Intermediate: '#ff7b35', Advanced: '#ff3d3d' };
const muscleColors = { Chest: '#c8f135', Back: '#ff7b35', Shoulders: '#a78bfa', Legs: '#ff3d3d', Arms: '#38bdf8', Core: '#fb923c' };

export default function Exercises() {
  const [search, setSearch] = useState('');
  const [muscle, setMuscle] = useState('All');
  const [equipment, setEquipment] = useState('All');
  const [level, setLevel] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = EXERCISES.filter(ex => {
    const s = search.toLowerCase();
    return (
      (muscle === 'All' || ex.muscle === muscle) &&
      (equipment === 'All' || ex.equipment === equipment) &&
      (level === 'All' || ex.level === level) &&
      (ex.name.toLowerCase().includes(s) || ex.muscle.toLowerCase().includes(s))
    );
  });

  return (
    <div className="p-6 space-y-6 max-w-6xl">
      <div>
        <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.15em' }}>LIBRARY</p>
        <h1 className="font-display text-5xl">EXERCISE VAULT</h1>
        <p style={{ color: '#666', marginTop: '6px' }}>{EXERCISES.length} exercises with form guides</p>
      </div>

      {/* Search & Filter */}
      <div className="space-y-3">
        <div className="relative">
          <FontAwesomeIcon icon={faSearch} color="#555" className="absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search exercises..."
            className="w-full pl-11 pr-4 py-3 rounded-xl outline-none text-sm"
            style={{ background: '#111', border: '1px solid #222', color: '#f0f0f0' }}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Muscle Groups */}
          {MUSCLE_GROUPS.map(m => (
            <button key={m} onClick={() => setMuscle(m)}
              className="px-3 py-1.5 rounded-lg font-mono text-xs transition-all"
              style={{
                background: muscle === m ? (muscleColors[m] || '#c8f135') : '#111',
                color: muscle === m ? '#0a0a0a' : '#666',
                border: `1px solid ${muscle === m ? (muscleColors[m] || '#c8f135') : '#222'}`,
              }}>
              {m}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {LEVELS.map(l => (
            <button key={l} onClick={() => setLevel(l)}
              className="px-3 py-1.5 rounded-lg font-mono text-xs transition-all"
              style={{
                background: level === l ? (levelColors[l] || '#444') : '#111',
                color: level === l ? '#0a0a0a' : '#666',
                border: `1px solid ${level === l ? (levelColors[l] || '#444') : '#222'}`,
              }}>
              {l}
            </button>
          ))}
          {EQUIPMENT_TYPES.slice(1).map(eq => (
            <button key={eq} onClick={() => setEquipment(equipment === eq ? 'All' : eq)}
              className="px-3 py-1.5 rounded-lg font-mono text-xs transition-all"
              style={{
                background: equipment === eq ? '#1a1a1a' : '#111',
                color: equipment === eq ? '#c8f135' : '#555',
                border: `1px solid ${equipment === eq ? '#333' : '#1a1a1a'}`,
              }}>
              {eq}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(ex => (
          <div
            key={ex.id}
            className="card-dark rounded-xl p-4 cursor-pointer"
            onClick={() => setSelected(selected?.id === ex.id ? null : ex)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="text-3xl"><FontAwesomeIcon icon={ex.faIcon} color={ex.color} size="xl" /></div>
              <div className="flex flex-col items-end gap-1">
                <span className="font-mono text-xs px-2 py-0.5 rounded"
                  style={{ background: `${levelColors[ex.level]}20`, color: levelColors[ex.level], fontSize: '9px' }}>
                  {ex.level.toUpperCase()}
                </span>
                <span className="font-mono text-xs" style={{ color: '#444' }}>{ex.equipment}</span>
              </div>
            </div>

            <h3 className="font-medium mb-1">{ex.name}</h3>
            <p className="font-mono text-xs mb-3" style={{ color: muscleColors[ex.muscle] || '#888' }}>{ex.muscle}</p>

            <div className="flex justify-between">
              {[
                { label: 'SETS', val: ex.sets },
                { label: 'REPS', val: ex.reps },
                { label: 'REST', val: ex.rest },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="font-mono text-xs" style={{ color: '#444' }}>{s.label}</p>
                  <p className="font-display text-lg" style={{ color: '#c8f135' }}>{s.val}</p>
                </div>
              ))}
            </div>

            {selected?.id === ex.id && (
              <div className="mt-3 pt-3" style={{ borderTop: '1px solid #2a2a2a' }}>
                <p className="text-xs leading-relaxed" style={{ color: '#888' }}>{ex.desc}</p>
                <div className="flex items-center gap-2 mt-2">
                  <FontAwesomeIcon icon={faFilter} color="#ff7b35" size="xs" />
                  <span className="font-mono text-xs" style={{ color: '#ff7b35' }}>{ex.calories} kcal/set</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <FontAwesomeIcon icon={faSearch} size="3x" color="#888" />
          <p style={{ color: '#555', marginTop: '12px' }}>No exercises found. Try different filters.</p>
        </div>
      )}
    </div>
  );
}
