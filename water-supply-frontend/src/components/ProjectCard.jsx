import { MapPin, Pencil, Trash2, Workflow } from "lucide-react";

function formatMeters(value) {
  return `${Number(value ?? 0).toLocaleString("en-IN")} m`;
}

export default function ProjectCard({ project, onEdit, onDelete }) {
  const percent = Math.max(0, Math.min(100, Number(project.completionPercentage ?? 0)));
  const statusClass = (project.status || "Not Started").toLowerCase().replaceAll(" ", "-");

  return (
    <article className="project-card">
      <div className="project-card-head">
        <div className="project-symbol"><Workflow size={20} /></div>
        <span className={`status-pill ${statusClass}`}>{project.status}</span>
      </div>
      <h3>{project.projectName}</h3>
      <div className="project-location"><MapPin size={14} />{project.location}</div>

      <div className="progress-label"><span>Pipeline progress</span><strong>{percent.toFixed(1)}%</strong></div>
      <div className="progress-track"><div className="progress-value" style={{ width: `${percent}%` }} /></div>

      <div className="project-stats">
        <div><span>Completed</span><strong>{formatMeters(project.completedLength)}</strong></div>
        <div><span>Pending</span><strong>{formatMeters(project.pendingLength)}</strong></div>
        <div><span>Total</span><strong>{formatMeters(project.totalLength)}</strong></div>
      </div>
      <div className="project-card-footer">
        <span>Project ID: {project.projectId}</span>
        <div className="card-actions">
          <button className="icon-button" title="Edit project" onClick={() => onEdit(project)}><Pencil size={15} /></button>
          <button className="icon-button danger-icon" title="Delete project" onClick={() => onDelete(project)}><Trash2 size={15} /></button>
        </div>
      </div>
    </article>
  );
}
