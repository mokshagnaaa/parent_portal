import IconImage from '../../components/IconImage';
import { textSymbols } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function Fees({ feeStats, dues, history, onPayClick }) {
  return (
    <section className="page-card">
      <div className="page-title">
        <h1>Fee Payments & Due Dates</h1>
        <p>Track fee details, due dates, receipts, and payment history.</p>
      </div>

      <div className="fee-page-grid">
        <article className="fee-hero-card">
          <div className="section-title"><IconImage src={imagePath('icon-panel-fees')} /><h2>Fee Summary</h2></div>
          <div className="fee-summary page-fee-summary">
            <div><small>Total Fee</small><strong>{textSymbols.rupee}{feeStats.total.toLocaleString()}</strong></div>
            <div><small>Paid</small><strong>{textSymbols.rupee}{feeStats.paid.toLocaleString()}</strong></div>
            <div><small>Due Amount</small><strong className={feeStats.due > 0 ? "danger" : ""}>{textSymbols.rupee}{feeStats.due.toLocaleString()}</strong></div>
          </div>
          <div className="progress"><span style={{ width: `${feeStats.progress}%` }} /></div>
          <div className="progress-meta"><small>Payment completed</small><strong>{feeStats.progress}%</strong></div>
          {feeStats.due > 0 && (
            <button className="pay-button jumbo" type="button" onClick={onPayClick}>
              <IconImage src={imagePath('icon-pay')} /> Pay Now
            </button>
          )}
        </article>

        <article className="fee-hero-card">
          <div className="section-title"><IconImage src={imagePath('icon-panel-attendance')} /><h2>Upcoming Due Dates</h2></div>
          <div className="due-list">
            {dues.map((due) => (
              <div className="due-item" key={due.item}>
                <div><strong>{due.item}</strong><p>{due.date}</p></div>
                <div><strong className={due.status === 'Due' ? 'danger' : ''}>{due.amount}</strong><span className={`status-pill ${due.status === 'Due' ? 'warning' : due.status === 'Paid' ? 'success' : 'success'}`}>{due.status}</span></div>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="table-card">
        <div className="section-title"><IconImage src={imagePath('icon-pay')} /><h2>Payment History & Receipts</h2></div>
        <table className="erp-table">
          <thead>
            <tr>
              <th>Receipt</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Mode</th>
              <th>Status</th>
              <th>Receipt</th>
            </tr>
          </thead>
          <tbody>
            {history.map((payment) => (
              <tr key={payment.receipt}>
                <td>{payment.receipt}</td>
                <td>{payment.date}</td>
                <td>{payment.amount}</td>
                <td>{payment.mode}</td>
                <td><span className="status-pill success">{payment.status}</span></td>
                <td><button className="receipt-button" type="button">Download</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
