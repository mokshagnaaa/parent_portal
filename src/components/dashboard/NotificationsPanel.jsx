import IconImage from '../IconImage';
import { notices, textSymbols } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function NotificationsPanel({ onNavigate }) {
  const handleNavigate = (e) => {
    e.preventDefault();
    if (onNavigate) onNavigate('notifications');
  };

  return (
    <article className="panel notifications-panel">
      <div className="panel-head">
        <h2><span><IconImage src={imagePath('icon-panel-notification')} /></span> School Notifications</h2>
        <a href="#" onClick={handleNavigate}>View All {textSymbols.arrow}</a>
      </div>
      <div className="notice-list">
        {notices.map((notice) => (
          <div className="notice" key={notice.title}>
            <span className={`notice-icon ${notice.tone}`}><IconImage src={notice.icon} /></span>
            <div>
              <strong>{notice.title}</strong>
              <p>{notice.date} {textSymbols.bullet} {notice.time}</p>
            </div>
            <i />
          </div>
        ))}
      </div>
      <a className="panel-action" href="#" onClick={handleNavigate}>View All Notifications <span>{textSymbols.arrow}</span></a>
    </article>
  );
}
