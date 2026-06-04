import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { SUPPLEMENTS } from '../data/gymData';

const priorityColors = { Essential: '#c8f135', Recommended: '#ff7b35', Optional: '#888' };

export default function Supplements() {
  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <p className="font-mono text-xs mb-1" style={{ color: '#c8f135', letterSpacing: '0.15em' }}>SUPPLEMENTATION</p>
        <h1 className="font-display text-5xl">SUPPLEMENT STACK</h1>
        <p style={{ color: '#666', marginTop: '6px' }}>Evidence-based supplement recommendations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SUPPLEMENTS.map((s, i) => (
          <div key={s.name} className="card-dark rounded-xl p-5 flex items-start gap-4">
            <FontAwesomeIcon icon={s.faIcon} size="2x" color={s.color} />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium">{s.name}</h3>
                <span className="font-mono text-xs px-2 py-0.5 rounded"
                  style={{ background: `${priorityColors[s.priority]}20`, color: priorityColors[s.priority], fontSize: '9px' }}>
                  {s.priority.toUpperCase()}
                </span>
              </div>
              <p className="text-xs mb-2" style={{ color: '#888' }}>{s.benefit}</p>
              <div className="flex gap-4">
                <div>
                  <p className="font-mono text-xs" style={{ color: '#444' }}>DOSE</p>
                  <p className="font-mono text-xs" style={{ color: '#c8f135' }}>{s.dose}</p>
                </div>
                <div>
                  <p className="font-mono text-xs" style={{ color: '#444' }}>TIMING</p>
                  <p className="font-mono text-xs" style={{ color: '#f0f0f0' }}>{s.timing}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="rounded-xl p-4" style={{ background: 'rgba(255,61,61,0.08)', border: '1px solid rgba(255,61,61,0.2)' }}>
        <p className="text-xs" style={{ color: '#ff3d3d' }}>
          ⚠️ <strong>Disclaimer:</strong> These are general recommendations. Consult a healthcare professional before starting any supplement regimen, especially if you have pre-existing conditions or take medications.
        </p>
      </div>
    </div>
  );
}
