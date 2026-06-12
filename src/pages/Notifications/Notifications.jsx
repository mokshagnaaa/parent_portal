import IconImage from '../../components/IconImage';
import { notificationMessages, textSymbols } from '../../data/dashboardData';

export default function Notifications() {
  return (
    <section className="page-card">
      <div className="page-title">
        <h1>School Notifications</h1>
        <p>Important school updates and reminders for Aarav.</p>
      </div>
      <div className="message-card-list">
        {notificationMessages.map((message) => (
          <article className="message-card" key={message.title}>
            <span className={`notice-icon ${message.tone}`}><IconImage src={message.icon} /></span>
            <div>
              <div className="message-head">
                <h2>{message.title}</h2>
                <time>{message.date} {textSymbols.bullet} {message.time}</time>
              </div>
              <p>{message.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
