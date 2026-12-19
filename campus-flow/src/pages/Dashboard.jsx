import { Link } from 'react-router-dom';
import { useApp, STATUSES } from '../context/AppContext.jsx';
import TaskItem, { statusClass } from '../components/TaskItem.jsx';
import { Empty } from '../components/States.jsx';
import Icon from '../components/Icons.jsx';

export default function Dashboard() {
  const { courses, tasks } = useApp();
  const upcoming = tasks.filter((t) => t.status !== 'Completed').sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5);
  const recent = [...tasks].sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')).slice(0, 5);

  return (
    <>
      <div className="grid stats">
        <Link to="/courses" className="stat">
          <span className="stat-icon"><Icon name="courses" /></span>
          <span><strong>{courses.length}</strong><span className="stat-label">Courses</span></span>
        </Link>
        <Link to="/tasks" className="stat">
          <span className="stat-icon"><Icon name="tasks" /></span>
          <span><strong>{tasks.length}</strong><span className="stat-label">Tasks</span></span>
        </Link>
        {STATUSES.map((s) => (
          <div className="stat" key={s}>
            <span className={`dot big ${statusClass(s)}`} aria-hidden="true" />
            <span><strong>{tasks.filter((t) => t.status === s).length}</strong><span className="stat-label">{s}</span></span>
          </div>
        ))}
      </div>
      <div className="cols">
        <section className="panel">
          <h2 className="panel-title"><Icon name="clock" size={18} /> Upcoming deadlines</h2>
          {upcoming.length ? <ul className="list">{upcoming.map((t) => <TaskItem key={t.id} task={t} />)}</ul> : <Empty text="No upcoming deadlines." />}
        </section>
        <section className="panel">
          <h2 className="panel-title"><Icon name="edit" size={18} /> Recently updated</h2>
          {recent.length ? <ul className="list">{recent.map((t) => <TaskItem key={t.id} task={t} />)}</ul> : <Empty text="No tasks yet." />}
        </section>
      </div>
    </>
  );
}
