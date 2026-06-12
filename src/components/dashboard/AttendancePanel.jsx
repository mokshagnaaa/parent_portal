import IconImage from '../IconImage';
import { textSymbols } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function AttendancePanel({ onNavigate }) {
  const handleNavigate = (e) => {
    e.preventDefault();
    if (onNavigate) onNavigate('attendance');
  };

  return (
    <article className="panel attendance-panel">
      <div className="panel-head">
        <h2><span><IconImage src={imagePath('icon-panel-attendance')} /></span> Attendance Overview</h2>
        <button type="button">This Month {textSymbols.chevron}</button>
      </div>
      <div className="attendance-content">
        <div className="donut" aria-label="96 percent present">
          <span>
            96%
            <small>Present</small>
          </span>
        </div>
        <ul className="legend">
          <li><span className="dot green-dot" />Present <strong>24 Days</strong></li>
          <li><span className="dot red-dot" />Absent <strong>1 Day</strong></li>
          <li><span className="dot amber-dot" />Late <strong>1 Day</strong></li>
        </ul>
      </div>
      <a className="panel-action" href="#" onClick={handleNavigate}>View Full Attendance <span>{textSymbols.arrow}</span></a>
    </article>
  );
}
