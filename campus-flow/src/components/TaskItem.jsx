import { Link } from 'react-router-dom';
import { useApp, STATUSES } from '../context/AppContext.jsx';
import Icon from './Icons.jsx';

export const statusClass = (s) => 's-' + s.replace(/\s+/g, '');

export default function TaskItem({ task, showCourse = true }) {
  const { courses, setTaskStatus } = useApp();
  const course = courses.find((c) => c.id === task.courseId);
  return (
    <li className="task">
      <span className={`dot ${statusClass(task.status)}`} title={task.status} aria-hidden="true" />
      <div className="task-main">
        <Link to={`/tasks/${task.id}`} className="title">{task.title}</Link>
        <div className="task-meta small muted">
          {showCourse && course && <span className="badge">{course.code}</span>}
          <span className="with-icon"><Icon name="calendar" size={14} /> {task.dueDate}</span>
          <span className={`pill p-${task.priority}`}>{task.priority}</span>
        </div>
      </div>
      <select value={task.status} onChange={(e) => setTaskStatus(task.id, e.target.value)} aria-label={`Status of ${task.title}`}>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
    </li>
  );
}
