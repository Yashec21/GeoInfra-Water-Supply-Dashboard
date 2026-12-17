import { useEffect, useState } from "react";
import { X } from "lucide-react";

const blankProject = { projectName: "", location: "", totalLength: "", completedLength: "0" };

export default function ProjectForm({ open, project, onClose, onSave }) {
  const [form, setForm] = useState(blankProject);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(project ? {
      projectName: project.projectName ?? "",
      location: project.location ?? "",
      totalLength: project.totalLength ?? "",
      completedLength: project.completedLength ?? 0
    } : blankProject);
    setError("");
  }, [project, open]);

  if (!open) return null;

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    const total = Number(form.totalLength);
    const completed = Number(form.completedLength);

    if (!form.projectName.trim() || !form.location.trim()) {
      setError("Project name and location are required.");
      return;
    }
    if (!Number.isFinite(total) || total <= 0) {
      setError("Total pipeline length must be greater than zero.");
      return;
    }
    if (!Number.isFinite(completed) || completed < 0 || completed > total) {
      setError("Completed length must be between 0 and total length.");
      return;
    }

    setSaving(true);
    setError("");
    try {
      await onSave({
        projectName: form.projectName.trim(),
        location: form.location.trim(),
        totalLength: total,
        completedLength: completed
      });
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.detail || "Could not save project. Check the backend.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="form-title" onMouseDown={e => e.stopPropagation()}>
        <div className="modal-heading">
          <div><span className="eyebrow">PROJECT DETAILS</span><h2 id="form-title">{project ? "Edit project" : "Add new project"}</h2><p>Enter the pipeline information below.</p></div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <form onSubmit={submit}>
          <label>Project name<input name="projectName" value={form.projectName} onChange={change} placeholder="e.g. North Zone Water Supply Scheme" /></label>
          <label>Location<input name="location" value={form.location} onChange={change} placeholder="e.g. Pune" /></label>
          <div className="form-two-columns">
            <label>Total length (metres)<input type="number" name="totalLength" min="0.01" step="0.01" value={form.totalLength} onChange={change} /></label>
            <label>Completed length (metres)<input type="number" name="completedLength" min="0" step="0.01" value={form.completedLength} onChange={change} /></label>
          </div>
          {error && <div className="form-error">{error}</div>}
          <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" disabled={saving}>{saving ? "Saving..." : project ? "Save changes" : "Create project"}</button></div>
        </form>
      </section>
    </div>
  );
}
