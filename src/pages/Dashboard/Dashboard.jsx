import HeroPanel from '../../components/dashboard/HeroPanel';
import AttendancePanel from '../../components/dashboard/AttendancePanel';
import PerformancePanel from '../../components/dashboard/PerformancePanel';
import NotificationsPanel from '../../components/dashboard/NotificationsPanel';
import FeesPanel from '../../components/dashboard/FeesPanel';

export default function Dashboard({ onNavigate, feeStats, onPayClick, dashboardStats }) {
  return (
    <div className="page-content">
      <HeroPanel onNavigate={onNavigate} dashboardStats={dashboardStats} />
      <section className="dashboard-grid">
        <AttendancePanel onNavigate={onNavigate} />
        <PerformancePanel onNavigate={onNavigate} />
        <NotificationsPanel onNavigate={onNavigate} />
        <FeesPanel onNavigate={onNavigate} feeStats={feeStats} onPayClick={onPayClick} />
      </section>
    </div>
  );
}
