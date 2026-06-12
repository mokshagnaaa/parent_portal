import IconImage from '../IconImage';
import { textSymbols } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function PerformancePanel({ onNavigate }) {
  const handleNavigate = (e) => {
    e.preventDefault();
    if (onNavigate) onNavigate('academic');
  };

  return (
    <article className="panel performance-panel">
      <div className="panel-head">
        <h2><span><IconImage src={imagePath('icon-panel-performance')} /></span> Academic Performance</h2>
        <button type="button">This Term {textSymbols.chevron}</button>
      </div>
      <div className="chart-wrap">
        <svg viewBox="0 0 520 230" role="img" aria-label="Academic performance trend chart">
          <defs>
            <linearGradient id="lineFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#0b67ff" stopOpacity=".20" />
              <stop offset="100%" stopColor="#0b67ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="grid-lines">
            <line x1="52" y1="25" x2="495" y2="25" />
            <line x1="52" y1="73" x2="495" y2="73" />
            <line x1="52" y1="121" x2="495" y2="121" />
            <line x1="52" y1="169" x2="495" y2="169" />
          </g>
          <g className="axis-labels">
            <text x="16" y="29">100</text>
            <text x="26" y="77">75</text>
            <text x="26" y="125">50</text>
            <text x="26" y="173">25</text>
            <text x="34" y="214">0</text>
            <text x="40" y="224">Unit Test 1</text>
            <text x="178" y="224">Unit Test 2</text>
            <text x="320" y="224">Mid Term</text>
            <text x="438" y="224">Final Exam</text>
          </g>
          <path className="area" d="M74 126 L218 86 L358 82 L494 50 L494 194 L74 194 Z" />
          <path className="line" d="M74 126 L218 86 L358 82 L494 50" />
          <g className="points">
            <circle cx="74" cy="126" r="6" />
            <circle cx="218" cy="86" r="6" />
            <circle cx="358" cy="82" r="6" />
            <circle cx="494" cy="50" r="6" />
          </g>
        </svg>
      </div>
      <a className="plain-link" href="#" onClick={handleNavigate}>View Detailed Report <span>{textSymbols.arrow}</span></a>
    </article>
  );
}
