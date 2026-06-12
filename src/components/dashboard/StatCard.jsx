import IconImage from '../IconImage';

export default function StatCard({ stat, onNavigate }) {
  const handleClick = () => {
    if (!onNavigate) return;
    if (stat.title === 'Attendance') onNavigate('attendance');
    else if (stat.title === 'Average Score') onNavigate('academic');
    else if (stat.title === 'Notifications') onNavigate('notifications');
    else if (stat.title === 'Due Amount') onNavigate('fees');
  };

  return (
    <article 
      className={`stat-card ${stat.tone}`} 
      onClick={handleClick}
      style={{ cursor: onNavigate ? 'pointer' : 'default' }}
    >
      <div className="stat-icon"><IconImage src={stat.icon} /></div>
      <div>
        <h3>{stat.title}</h3>
        <strong>{stat.value}</strong>
        <p>{stat.caption}</p>
      </div>
      <svg viewBox="0 0 120 42" aria-hidden="true">
        <path d={stat.path} />
      </svg>
    </article>
  );
}
