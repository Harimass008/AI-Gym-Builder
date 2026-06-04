import { NavLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTachometerAlt, faDumbbell, faBoltLightning as faLightning, faUtensils, faPills as faPill, faArrowTrendUp as faTrendingUp, faCalendar, faRobot } from '@fortawesome/free-solid-svg-icons';

const navItems = [
  { to: '/', icon: faTachometerAlt, label: 'Dashboard' },
  { to: '/workouts', icon: faDumbbell, label: 'Workouts' },
  { to: '/exercises', icon: faLightning, label: 'Exercises' },
  { to: '/nutrition', icon: faUtensils, label: 'Nutrition' },
  { to: '/supplements', icon: faPill, label: 'Supplements' },
  { to: '/progress', icon: faTrendingUp, label: 'Progress' },
  { to: '/planner', icon: faCalendar, label: 'Planner' },
  { to: '/ai-coach', icon: faRobot, label: 'AI Coach' },
];

export default function Sidebar({ mobile, onClose }) {
  const location = useLocation();

  return (
    <aside
      className={`flex flex-col h-full ${mobile ? '' : ''}`}
      style={{ background: '#0d0d0d', borderRight: '1px solid #1a1a1a', width: mobile ? '100%' : '220px', minWidth: mobile ? undefined : '220px' }}
    >
      {/* Logo */}
      <div className="px-5 py-6" style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg" style={{ background: '#c8f135' }}>
            <FontAwesomeIcon icon={faDumbbell} size="lg" color="#0a0a0a" />
          </div>
          <div>
            <p className="font-display text-xl leading-none" style={{ color: '#c8f135', letterSpacing: '0.05em' }}>IRONMIND</p>
            <p className="font-mono text-xs" style={{ color: '#555', letterSpacing: '0.1em' }}>AI TRAINER</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="font-mono text-xs px-3 pb-3" style={{ color: '#444', letterSpacing: '0.15em' }}>MENU</p>
        {navItems.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <FontAwesomeIcon icon={icon} size="sm" />
            <span>{label}</span>
            {label === 'AI Coach' && (
              <span className="ml-auto text-xs px-1.5 py-0.5 rounded font-mono" style={{ background: 'rgba(200,241,53,0.15)', color: '#c8f135', fontSize: '10px' }}>AI</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4" style={{ borderTop: '1px solid #1a1a1a' }}>
        <div className="rounded-lg p-3" style={{ background: 'rgba(200,241,53,0.08)', border: '1px solid rgba(200,241,53,0.2)' }}>
          <p className="font-mono text-xs mb-1" style={{ color: '#c8f135' }}>WEEK 8</p>
          <p className="text-xs mb-2" style={{ color: '#888' }}>Power Hypertrophy</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '65%' }} />
          </div>
          <p className="text-xs mt-1" style={{ color: '#555' }}>65% complete</p>
        </div>
      </div>
    </aside>
  );
}
