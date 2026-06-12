import { textSymbols } from '../../data/dashboardData';
import StudentCard from './StudentCard';

export default function Topbar() {
  return (
    <header className="topbar">
      <button className="menu-button" type="button" aria-label="Open navigation">{textSymbols.menu}</button>
      <StudentCard />
    </header>
  );
}
