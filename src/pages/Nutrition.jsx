import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { DIET_PLANS } from '../data/gymData';

const MacroBar = ({ label, val, max, color }) => (
  <div>
    <div className="flex justify-between mb-1">
      <span className="font-mono text-xs" style={{ color: '#666' }}>{label}</span>
      <span className="font-mono text-xs" style={{ color }}>{val}g</span>
    </div>
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: `${Math.min((val / max) * 100, 100)}%`, background: color }} />
    </div>
  </div>
);

export default function Nutrition() {
  const [active, setActive] = useState(DIET_PLANS[0].id);
  const plan = DIET_PLANS.find(d => d.id === active);

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.15em' }}>FUELING</p>
        <h1 className="font-display text-5xl">NUTRITION PLANS</h1>
        <p style={{ color: '#666', marginTop: '6px' }}>Meal-by-meal blueprints for your goal</p>
      </div>

      {/* Plan Selector */}
      <div className="flex gap-3">
        {DIET_PLANS.map(d => (
          <button
            key={d.id}
            onClick={() => setActive(d.id)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
            style={{
              background: active === d.id ? `${d.color}15` : '#111',
              border: `1px solid ${active === d.id ? d.color : '#222'}`,
            }}
          >
            <FontAwesomeIcon icon={d.faIcon} size="lg" color={active === d.id ? d.color : '#888'} />
            <div className="text-left">
              <p className="font-display text-lg" style={{ color: active === d.id ? d.color : '#f0f0f0' }}>{d.name}</p>
              <p className="font-mono text-xs" style={{ color: '#555' }}>{d.goal}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Macros Overview */}
        <div className="card-dark rounded-2xl p-5">
          <p className="font-mono text-xs mb-4" style={{ color: '#c8f135', letterSpacing: '0.1em' }}>DAILY TARGETS</p>

          <div className="text-center mb-5">
            <p className="font-display text-5xl" style={{ color: plan.color }}>{plan.calories.toLocaleString()}</p>
            <p className="font-mono text-xs" style={{ color: '#555' }}>CALORIES</p>
          </div>

          <div className="space-y-4">
            <MacroBar label="PROTEIN" val={plan.protein} max={300} color="#c8f135" />
            <MacroBar label="CARBS" val={plan.carbs} max={500} color="#ff7b35" />
            <MacroBar label="FAT" val={plan.fat} max={150} color="#ff3d3d" />
          </div>

          <div className="mt-4 pt-4 space-y-2" style={{ borderTop: '1px solid #1a1a1a' }}>
            {[
              { label: 'Protein', val: plan.protein, cal: plan.protein * 4, color: '#c8f135' },
              { label: 'Carbs', val: plan.carbs, cal: plan.carbs * 4, color: '#ff7b35' },
              { label: 'Fat', val: plan.fat, cal: plan.fat * 9, color: '#ff3d3d' },
            ].map(m => (
              <div key={m.label} className="flex justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: m.color }} />
                  <span className="text-xs" style={{ color: '#888' }}>{m.label}</span>
                </div>
                <span className="font-mono text-xs" style={{ color: '#555' }}>{m.cal} kcal</span>
              </div>
            ))}
          </div>
        </div>

        {/* Meal Timeline */}
        <div className="lg:col-span-2 space-y-4">
          {plan.meals.map((meal, i) => {
            const totalCal = meal.foods.reduce((s, f) => s + f.calories, 0);
            const totalPro = meal.foods.reduce((s, f) => s + f.protein, 0);
            return (
              <div key={i} className="card-dark rounded-xl overflow-hidden">
                <div className="flex items-center justify-between p-4" style={{ background: '#151515' }}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs px-2 py-1 rounded" style={{ background: `${plan.color}20`, color: plan.color }}>{meal.time}</span>
                    <p className="font-medium">{meal.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm" style={{ color: plan.color }}>{totalCal} kcal</p>
                    <p className="font-mono text-xs" style={{ color: '#555' }}>{totalPro}g protein</p>
                  </div>
                </div>

                <div className="p-4 grid grid-cols-2 gap-2">
                  {meal.foods.map((food, j) => (
                    <div key={j} className="flex justify-between items-start p-2 rounded-lg" style={{ background: '#111' }}>
                      <div>
                        <p className="text-xs font-medium">{food.name}</p>
                        <p className="text-xs" style={{ color: '#555' }}>{food.amount}</p>
                      </div>
                      <div className="text-right ml-2">
                        <p className="font-mono text-xs" style={{ color: '#f0f0f0' }}>{food.calories}cal</p>
                        <p className="font-mono text-xs" style={{ color: '#c8f135' }}>{food.protein}g P</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
