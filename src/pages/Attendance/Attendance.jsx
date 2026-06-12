import IconImage from '../../components/IconImage';
import { attendanceRows, textSymbols } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function Attendance() {
  return (
    <section className="page-card">
      <div className="page-title">
        <h1>Child Attendance</h1>
        <p>Overview of your child's attendance across all subjects.</p>
      </div>

      <div className="metric-grid four">
        <article className="metric-card blue-soft"><IconImage src={imagePath('icon-panel-attendance')} /><span>Total Classes</span><strong>220</strong></article>
        <article className="metric-card green-soft"><IconImage src={imagePath('icon-stat-attendance')} /><span>Total Present</span><strong>211</strong></article>
        <article className="metric-card red-soft"><IconImage src={imagePath('icon-notifications')} /><span>Total Absent</span><strong>9</strong></article>
        <article className="metric-card purple-soft"><IconImage src={imagePath('icon-stat-score')} /><span>Attendance Percentage</span><strong>95.91%</strong><em>Excellent</em></article>
      </div>

      <div className="table-card">
        <table className="erp-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Total Classes</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Attendance %</th>
            </tr>
          </thead>
          <tbody>
            {attendanceRows.map((row) => (
              <tr key={row.subject}>
                <td className="subject-cell"><span className="subject-icon"><IconImage src={row.icon} /></span>{row.subject}</td>
                <td>{row.total}</td>
                <td>{row.present}</td>
                <td>{row.absent}</td>
                <td><strong>{row.percentage}</strong> <span className="status-pill success">Excellent</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="summary-strip">
        <div><IconImage src={imagePath('icon-panel-attendance')} /><span>Total Classes</span><strong>220</strong></div>
        <div><IconImage src={imagePath('icon-stat-attendance')} /><span>Total Present</span><strong>211</strong></div>
        <div><IconImage src={imagePath('icon-notifications')} /><span>Total Absent</span><strong>9</strong></div>
        <div><IconImage src={imagePath('icon-stat-score')} /><span>Attendance Percentage</span><strong>95.91%</strong><em>Excellent</em></div>
      </div>
    </section>
  );
}
