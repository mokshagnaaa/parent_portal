import IconImage from '../IconImage';
import { navItems } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="crest" aria-hidden="true">
          <span><IconImage src={imagePath('icon-school-star')} /></span>
          <strong><IconImage src={imagePath('icon-school-book')} /></strong>
        </div>
        <div>
          <h1>Greenfield</h1>
          <p>International School</p>
        </div>
      </div>

      <nav className="side-nav" aria-label="Parent portal navigation">
        {navItems.map((item) => (
          <button className={activePage === item.id ? 'active' : ''} type="button" onClick={() => onNavigate(item.id)} key={item.label}>
            <span className="nav-icon"><IconImage src={item.icon} /></span>
            {item.label}
            {item.badge && <span className="badge">{item.badge}</span>}
          </button>
        ))}
      </nav>

      <div className="school-art" aria-hidden="true">
        <div className="moon" />
        <div className="building">
          <div className="roof" />
          <div className="tower" />
          <div className="base" />
        </div>
        <p>
          Together, we nurture
          <br />
          future leaders.
        </p>
        <span><IconImage src={imagePath('icon-heart')} /></span>
      </div>
    </aside>
  );
}
