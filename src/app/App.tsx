import { NavLink, Route, Routes } from 'react-router-dom';
import { AboutPage } from '../pages/AboutPage';
import { FocusRadarPage } from '../pages/FocusRadarPage';
import { HomePage } from '../pages/HomePage';
import { MemoryReactorPage } from '../pages/MemoryReactorPage';
import { PatternScannerPage } from '../pages/PatternScannerPage';
import { SignalControlPage } from '../pages/SignalControlPage';

const links = [
  ['/', 'Focus Lab'],
  ['/memory-reactor', 'Memory Reactor'],
  ['/pattern-scanner', 'Pattern Scanner'],
  ['/signal-control', 'Signal Control'],
  ['/focus-radar', 'Focus Radar'],
  ['/about', 'About'],
] as const;

export function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="Focus Lab home">
          <span className="brand-mark" aria-hidden="true">FL</span>
          <span>Focus Lab</span>
        </NavLink>
        <nav className="nav-scroll" aria-label="Primary navigation">
          {links.slice(1).map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/memory-reactor" element={<MemoryReactorPage />} />
          <Route path="/pattern-scanner" element={<PatternScannerPage />} />
          <Route path="/signal-control" element={<SignalControlPage />} />
          <Route path="/focus-radar" element={<FocusRadarPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
    </div>
  );
}
