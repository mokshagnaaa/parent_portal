import IconImage from '../IconImage';
import { teachers, textSymbols } from '../../data/dashboardData';
import { imagePath } from '../../utils/assets';

export default function TeacherCommunication({ onNavigate }) {
  const activeTeacher = teachers[0];

  const handleNavigate = (e) => {
    e.preventDefault();
    if (onNavigate) onNavigate('communication');
  };

  return (
    <article className="panel chat-panel">
      <div className="panel-head">
        <h2><span><IconImage src={imagePath('icon-panel-teacher')} /></span> Teacher Communication</h2>
        <a href="#" onClick={handleNavigate}>View All {textSymbols.arrow}</a>
      </div>
      <div className="chat-layout">
        <div className="teacher-list">
          {teachers.map((teacher) => (
            <button className={`teacher ${teacher.active ? 'active' : ''}`} type="button" onClick={handleNavigate} key={teacher.name}>
              <img src={teacher.image} alt={teacher.name} />
              <span>
                <strong>{teacher.name}</strong>
                <small>{teacher.subject}</small>
              </span>
              {teacher.unread && <em>{teacher.unread}</em>}
            </button>
          ))}
        </div>
        <div className="conversation">
          <div className="conversation-head">
            <img src={activeTeacher.image} alt={activeTeacher.name} />
            <div>
              <strong>{activeTeacher.name}</strong>
              <small>{activeTeacher.subject}</small>
            </div>
            <button type="button" aria-label="Conversation options">...</button>
          </div>
          <p className="bubble incoming">
            Aarav has shown excellent improvement in creative writing. Keep up the great work!
            <small>1h ago</small>
          </p>
          <p className="bubble outgoing">
            Thank you ma'am for your guidance and support.
            <small>Just now</small>
          </p>
        </div>
      </div>
      <a className="plain-link centered" href="#" onClick={handleNavigate}>Start New Conversation <span>{textSymbols.arrow}</span></a>
    </article>
  );
}
