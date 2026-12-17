import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, CheckCircle2, Clock3, FolderKanban, Plus, RefreshCw, Search, Ruler } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { createProject, getAllProjects, getDashboardSummary, removeProject, updateProject } from "../services/projectService";
import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";

const STATUS_OPTIONS = ["All", "Not Started", "In Progress", "Completed"];
const CHART_COLORS = ["#94a3b8", "#f59e0b", "#16a34a"];
const number = value => Number(value ?? 0).toLocaleString("en-IN");
const messageFrom = err => err.response?.data?.message || err.response?.data?.detail || err.message || "Unexpected error";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [projectRows, dashboard] = await Promise.all([getAllProjects(), getDashboardSummary()]);
      setProjects(projectRows);
      setSummary(dashboard);
    } catch (err) {
      setError(`Unable to load dashboard: ${messageFrom(err)}. Confirm Spring Boot is running at localhost:8080.`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const visibleProjects = useMemo(() => projects.filter(project => {
    const query = search.trim().toLowerCase();
    const matchesText = !query || project.projectName?.toLowerCase().includes(query) || project.location?.toLowerCase().includes(query);
    return matchesText && (status === "All" || project.status === status);
  }), [projects, search, status]);

  async function saveProject(data) {
    if (editing) await updateProject(editing.projectId, data);
    else await createProject(data);
    setFormOpen(false);
    setEditing(null);
    setNotice(editing ? "Project updated successfully." : "Project created successfully.");
    await refresh();
  }

  function editProject(project) {
    setEditing(project);
    setFormOpen(true);
  }

  async function deleteProject(project) {
    if (!window.confirm(`Delete "${project.projectName}"? This cannot be undone.`)) return;
    try {
      await removeProject(project.projectId);
      setNotice("Project deleted successfully.");
      await refresh();
    } catch (err) {
      setError(`Could not delete project: ${messageFrom(err)}`);
    }
  }

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  const chartData = summary ? [
    { name: "Not Started", value: summary.notStarted },
    { name: "In Progress", value: summary.inProgress },
    { name: "Completed", value: summary.completed }
  ].filter(item => item.value > 0) : [];

  const stats = summary ? [
    { title: "Total projects", value: number(summary.totalProjects), note: "Projects in portfolio", icon: FolderKanban, tone: "blue" },
    { title: "Total pipeline", value: `${number(summary.totalLength)} m`, note: "Combined pipeline length", icon: Ruler, tone: "indigo" },
    { title: "Completed length", value: `${number(summary.completedLength)} m`, note: "Pipeline completed", icon: CheckCircle2, tone: "green" },
    { title: "Pending length", value: `${number(summary.pendingLength)} m`, note: "Pipeline remaining", icon: Clock3, tone: "orange" }
  ] : [];

  return (
    <main className="page-content">
      <section className="page-title-row">
        <div><span className="eyebrow">PROJECT PORTFOLIO</span><h1>Water Supply Dashboard</h1><p>Track pipeline progress and manage infrastructure projects.</p></div>
        <button className="primary-button" onClick={openCreate}><Plus size={17} /> Add new project</button>
      </section>

      {error && <div className="alert alert-error">{error}<button onClick={refresh}>Retry</button></div>}
      {notice && <div className="alert alert-success">{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}

      {loading ? <div className="loading-panel"><RefreshCw className="spin" size={22} /> Loading project information...</div> : <>
        <section className="stats-grid">
          {stats.map(item => <StatCard key={item.title} {...item} />)}
        </section>

        <section className="insights-grid">
          <article className="surface pipeline-panel">
            <div className="section-heading"><div><h2>Pipeline progress</h2><p>Overall completion across all projects</p></div><span className="subtle-chip">Portfolio summary</span></div>
            <div className="overall-percent">{Number(summary?.overallCompletion ?? 0).toFixed(1)}<span>%</span></div>
            <div className="progress-track overall-track"><div className="progress-value" style={{ width: `${Math.max(0, Math.min(100, Number(summary?.overallCompletion ?? 0)))}%` }} /></div>
            <div className="pipeline-breakdown">
              <div><span>Total pipeline</span><strong>{number(summary?.totalLength)} m</strong></div>
              <div><span>Completed</span><strong className="green-text">{number(summary?.completedLength)} m</strong></div>
              <div><span>Pending</span><strong>{number(summary?.pendingLength)} m</strong></div>
            </div>
          </article>

          <article className="surface status-panel">
            <div className="section-heading"><div><h2>Project status</h2><p>Projects grouped by current status</p></div><Activity size={19} className="muted-icon" /></div>
            {chartData.length ? <div className="chart-layout">
              <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={chartData} dataKey="value" nameKey="name" innerRadius={54} outerRadius={78} paddingAngle={3}>{chartData.map((entry, index) => <Cell key={entry.name} fill={CHART_COLORS[STATUS_OPTIONS.indexOf(entry.name) - 1] || CHART_COLORS[index]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
              <div className="chart-legend">{STATUS_OPTIONS.slice(1).map((label, i) => <div key={label}><i style={{ background: CHART_COLORS[i] }} /><span>{label}</span><strong>{summary?.[["notStarted", "inProgress", "completed"][i]] ?? 0}</strong></div>)}</div>
            </div> : <div className="empty-chart">No project status data yet.</div>}
          </article>
        </section>

        <section className="portfolio-section">
          <div className="section-heading portfolio-heading"><div><h2>Project portfolio</h2><p>Search, filter and manage water supply projects.</p></div><button className="secondary-button refresh-button" onClick={refresh}><RefreshCw size={15} /> Refresh</button></div>
          <div className="toolbar">
            <div className="search-field"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search project name or location..." /></div>
            <div className="filter-tabs">{STATUS_OPTIONS.map(option => <button key={option} className={status === option ? "selected" : ""} onClick={() => setStatus(option)}>{option}</button>)}</div>
          </div>

          {visibleProjects.length ? <div className="project-grid">{visibleProjects.map(project => <ProjectCard key={project.projectId} project={project} onEdit={editProject} onDelete={deleteProject} />)}</div> : <div className="empty-state"><FolderKanban size={34} /><h3>No projects found</h3><p>Change your search or status filter, or create a new project.</p><button className="primary-button" onClick={openCreate}><Plus size={16} /> Add project</button></div>}
        </section>
      </>}

      <ProjectForm open={formOpen} project={editing} onClose={() => { setFormOpen(false); setEditing(null); }} onSave={saveProject} />
    </main>
  );
}
