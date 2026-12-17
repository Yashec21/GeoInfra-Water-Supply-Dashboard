export default function StatCard({ title, value, note, icon: Icon, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={21} /></div>
      <p>{title}</p>
      <h2>{value}</h2>
      <span>{note}</span>
    </article>
  );
}
