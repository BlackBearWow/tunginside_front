import { useAnnouncementsStore } from "../store";

export default function NotificationPage() {
  const { announcements, readAnnouncements, addReadAnnouncementId } =
    useAnnouncementsStore();
  return (
    <section className="compact-page">
      <h1>공지사항</h1>
      <ul className="announcement-list">
        {announcements.map((v) => {
          const isRead = readAnnouncements.includes(Number(v.id));
          return (
            <li key={v.id}>
              <button type="button" onClick={() => addReadAnnouncementId(v.id)}>
                <strong className={isRead ? undefined : "announcement-unread"}>
                  {v.title}
                </strong>
                {!isRead && <span className="sr-only"> (읽지 않음)</span>}
                <p>{v.content}</p>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
