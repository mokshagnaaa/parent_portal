import IconImage from '../IconImage';
import { textSymbols } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function FeesPanel({ onNavigate, feeStats, onPayClick }) {
  const handleNavigate = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (onNavigate) onNavigate('fees');
  };

  const handlePay = () => {
    if (onPayClick) onPayClick();
  };

  return (
    <article className="panel fees-panel">
      <div className="panel-head">
        <h2><span><IconImage src={imagePath('icon-panel-fees')} /></span> Fee Payments & Due Dates</h2>
        <a href="#" onClick={handleNavigate}>View Details {textSymbols.arrow}</a>
      </div>
      <div className="fee-summary">
        <div>
          <small>Total Fee</small>
          <strong>{textSymbols.rupee}{feeStats.total.toLocaleString()}</strong>
        </div>
        <div>
          <small>Paid</small>
          <strong>{textSymbols.rupee}{feeStats.paid.toLocaleString()}</strong>
        </div>
        <div>
          <small>Due Amount</small>
          <strong className={feeStats.due > 0 ? "danger" : ""}>{textSymbols.rupee}{feeStats.due.toLocaleString()}</strong>
        </div>
      </div>
      <div className="progress"><span style={{ width: `${feeStats.progress}%` }} /></div>
      <div className="progress-meta"><small /><strong>{feeStats.progress}%</strong></div>
      <div className="due-row">
        <div>
          <strong>Upcoming Due Date</strong>
          <p>Term 1 Remaining Fee</p>
        </div>
        <div>
          <strong className={feeStats.due > 0 ? "danger" : ""}>20 Jun, 2026</strong>
          <p className={feeStats.due > 0 ? "danger" : ""}>{textSymbols.rupee}{feeStats.due.toLocaleString()}</p>
        </div>
      </div>
      {feeStats.due > 0 && (
        <button className="pay-button" type="button" onClick={handlePay}><IconImage src={imagePath('icon-pay')} /> Pay Now</button>
      )}
    </article>
  );
}
