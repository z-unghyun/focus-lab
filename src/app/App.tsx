import { NavLink, Route, Routes } from 'react-router-dom';
import { AboutPage } from '../pages/AboutPage';
import { ArticlePage } from '../pages/ArticlePage';
import { ContactPage } from '../pages/ContactPage';
import { FocusRadarPage } from '../pages/FocusRadarPage';
import { GuidesPage } from '../pages/GuidesPage';
import { HomePage } from '../pages/HomePage';
import { MemoryReactorPage } from '../pages/MemoryReactorPage';
import { PatternScannerPage } from '../pages/PatternScannerPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { SignalControlPage } from '../pages/SignalControlPage';
import { TermsPage } from '../pages/TermsPage';

const links = [
  ['/', 'Focus Lab'],
  ['/memory-reactor', 'Memory Reactor'],
  ['/pattern-scanner', 'Pattern Scanner'],
  ['/signal-control', 'Signal Control'],
  ['/focus-radar', 'Focus Radar'],
  ['/guides', 'Guides'],
  ['/about', 'About'],
] as const;

const footerLinks = [
  ['/guides', 'Guides'],
  ['/about', 'About'],
  ['/privacy', 'Privacy'],
  ['/terms', 'Terms'],
  ['/contact', 'Contact'],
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
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<ArticlePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div>
          <strong>Focus Lab</strong>
          <p>Casual browser games with clear rules, no account requirement, and no medical claims.</p>
        </div>
        <nav aria-label="Footer navigation">
          {footerLinks.map(([to, label]) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
        </nav>
      </footer>
    </div>
  );
}
