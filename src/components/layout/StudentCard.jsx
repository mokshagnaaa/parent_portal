import { textSymbols } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function StudentCard() {
  return (
    <section className="student-card" aria-label="Selected student">
      <img src={imagePath('avatar-student')} alt="Aarav Sharma" />
      <div>
        <h2>Aarav Sharma</h2>
        <p>
          Grade 7-A <span /> Roll No: 23
        </p>
      </div>
      <button type="button" aria-label="Change student">{textSymbols.chevron}</button>
    </section>
  );
}
