import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp, STATUSES } from '../context/AppContext.jsx';
import Icon from '../components/Icons.jsx';
import TaskForm from '../components/TaskForm.jsx';
import { ConfirmModal } from '../components/Modal.jsx';
import { ErrorState } from '../components/States.jsx';

export default function TaskDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const { tasks, courses, deleteTask, setTaskStatus } = useApp();
  const [edit, setEdit] = useState(false);
  const [del, setDel] = useState(false);
  const task = tasks.find((t) => String(t.id) === id);
  if (!task) return <ErrorState message="This task doesn't exist."><Link to="/tasks">Back to tasks</Link></ErrorState>;
  const course = courses.find((c) => c.id === task.courseId);

  return (
    <>
      <Link to="/tasks" className="back-link"><Icon name="back" size={16} /> Tasks</Link>
      <div className="row between">
        <h2>{task.title}</h2>
        <div className="row">
          <button className="btn ghost" onClick={() => setEdit(true)}><Icon name="edit" size={15} /> Edit</button>
          <button className="btn danger" onClick={() => setDel(true)}><Icon name="trash" size={15} /> Delete</button>
        </div>
      </div>
      <p className="description">{task.description || 'No description.'}</p>
      <dl className="meta panel">
        <dt>Course</dt><dd>{course ? <Link to={`/courses/${course.id}`}>{course.code} – {course.name}</Link> : '—'}</dd>
        <dt>Due date</dt><dd>{task.dueDate}</dd>
        <dt>Priority</dt><dd><span className={`pill p-${task.priority}`}>{task.priority}</span></dd>
        <dt>Status</dt>
        <dd>
          <select aria-label="Task status" value={task.status} onChange={(e) => setTaskStatus(task.id, e.target.value)}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </dd>
      </dl>
      {edit && <TaskForm task={task} onClose={() => setEdit(false)} />}
      {del && (
        <ConfirmModal
          message={`Delete "${task.title}"? This can't be undone.`}
          onCancel={() => setDel(false)}
          onConfirm={async () => { if (await deleteTask(task.id)) nav('/tasks'); }}
        />
      )}
    </>
  );
}
