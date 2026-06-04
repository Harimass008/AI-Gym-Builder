import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Workouts from './pages/Workouts';
import Exercises from './pages/Exercises';
import Nutrition from './pages/Nutrition';
import Supplements from './pages/Supplements';
import Progress from './pages/Progress';
import Planner from './pages/Planner';
import AICoach from './pages/AICoach';

export default function App() {
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const location = useLocation();
  const isAICoach = location.pathname === '/ai-coach';

  return (
    <div className="noise flex h-screen overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebar && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="flex-1 max-w-xs">
            <Sidebar mobile onClose={() => setMobileSidebar(false)} />
          </div>
          <div className="flex-1" style={{ background: 'rgba(0,0,0,0.7)' }} onClick={() => setMobileSidebar(false)} />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex flex-col">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 flex-shrink-0"
          style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded flex items-center justify-center" style={{ background: '#c8f135' }}>
              <span className="font-display text-sm" style={{ color: '#0a0a0a' }}>IM</span>
            </div>
            <span className="font-display text-xl" style={{ color: '#c8f135' }}>IRONMIND</span>
          </div>
          <button onClick={() => setMobileSidebar(true)} className="p-2 rounded-lg" style={{ background: '#111' }}>
            <FontAwesomeIcon icon={faBars} color="#888" />
          </button>
        </div>

        {/* Page Content */}
        <div className={`flex-1 ${isAICoach ? 'flex flex-col overflow-hidden' : 'overflow-y-auto'}`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/supplements" element={<Supplements />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/ai-coach" element={<AICoach />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
