import { useState } from 'react';
import IconImage from '../../components/IconImage';
import { resultRows, textSymbols, timetableRows, timetableSlots } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function Academic() {
  const [tab, setTab] = useState('timetable');

  return (
    <section className="page-card">
      <div className="page-title">
        <h1>Academic Performance</h1>
        <p>View your child's timetable and exam results.</p>
      </div>

      <div className="tabs">
        <button className={tab === 'timetable' ? 'active' : ''} type="button" onClick={() => setTab('timetable')}>
          <IconImage src={imagePath('icon-panel-attendance')} /> Time Table
        </button>
        <button className={tab === 'results' ? 'active' : ''} type="button" onClick={() => setTab('results')}>
          <IconImage src={imagePath('icon-panel-performance')} /> Results
        </button>
      </div>

      {tab === 'timetable' && (
        <div className="table-card">
          <div className="section-title"><IconImage src={imagePath('icon-panel-attendance')} /><h2>Class Timetable</h2></div>
          <div className="timetable-scroll">
            <table className="timetable">
              <thead>
                <tr>
                  <th>Day / Time</th>
                  {timetableSlots.map((slot) => <th key={slot}>{slot}</th>)}
                </tr>
              </thead>
              <tbody>
                {timetableRows.map((row) => (
                  <tr key={row.day}>
                    <th>{row.day}</th>
                    {row.subjects.map((subject, index) => (
                      <td key={`${row.day}-${subject}-${index}`}><span className={`subject-box tone-${index % 6}`}>{subject}</span></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'results' && (
        <>
          <div className="table-card">
            <div className="section-title split"><span><IconImage src={imagePath('icon-panel-performance')} /> <h2>Result</h2></span><button type="button">Term 1 (2024-25) {textSymbols.chevron}</button></div>
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Full Marks</th>
                  <th>Marks Obtained</th>
                  <th>Percentage</th>
                  <th>Pass/Fail</th>
                </tr>
              </thead>
              <tbody>
                {resultRows.map((row) => (
                  <tr key={row.subject}>
                    <td className="subject-cell"><span className="subject-icon"><IconImage src={row.icon} /></span>{row.subject}</td>
                    <td>{row.fullMarks}</td>
                    <td>{row.marks}</td>
                    <td>{row.percentage}</td>
                    <td><span className="status-pill success">{row.result}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="summary-strip">
            <div><IconImage src={imagePath('icon-panel-attendance')} /><span>Total Subjects</span><strong>7</strong></div>
            <div><IconImage src={imagePath('icon-stat-attendance')} /><span>Passed</span><strong>7</strong></div>
            <div><IconImage src={imagePath('icon-notifications')} /><span>Failed</span><strong>0</strong></div>
            <div><IconImage src={imagePath('icon-stat-score')} /><span>Overall Percentage</span><strong>89.43%</strong></div>
          </div>
        </>
      )}
    </section>
  );
}
