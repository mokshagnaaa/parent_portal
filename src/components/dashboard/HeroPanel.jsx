import IconImage from '../IconImage';
import StatCard from './StatCard';
import { stats as defaultStats } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function HeroPanel({ onNavigate, dashboardStats }) {
  const currentStats = dashboardStats || defaultStats;

  return (
    <section className="hero-panel">
      <div className="welcome">
        <h2>
          <span><IconImage src={imagePath('icon-morning')} /></span> Good Morning, Parent!
        </h2>
        <p>
          Here's what's happening with <strong>Aarav</strong> today.
        </p>
      </div>

      <div className="stat-grid">
        {currentStats.map((stat) => (
          <StatCard stat={stat} key={stat.title} onNavigate={onNavigate} />
        ))}
      </div>
    </section>
  );
}
