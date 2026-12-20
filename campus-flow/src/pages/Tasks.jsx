import { useMemo, useState } from 'react';
import { useApp, STATUSES, PRIORITIES } from '../context/AppContext.jsx';
import Icon from '../components/Icons.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskItem from '../components/TaskItem.jsx';
import { Empty } from '../components/States.jsx';

const rank = { Low: 1, Medium: 2, High: 3 };

export default function Tasks() {
  const { tasks, courses } = useApp();
  const [form, setForm] = useState(false);
  const [f, setF] = useState({ q: '', status: '', priority: '', course: '', sort: 'due' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const shown = useMemo(() => {
    const r = tasks.filter((t) =>
      t.title.toLowerCase().includes(f.q.toLowerCase()) &&
      (!f.status || t.status === f.status) &&
      (!f.priority || t.priority === f.priority) &&
      (!f.course || String(t.courseId) === f.course)
    );
    return r.sort((a, b) => f.sort === 'priority' ? rank[b.priority] - rank[a.priority] : a.dueDate.localeCompare(b.dueDate));
  }, [tasks, f]);

  return (
    <>
      <div className="row between">
        <h2>Tasks</h2>
        <button className="btn" onClick={() => setForm(true)}><Icon name="plus" size={16} /> Add task</button>
      </div>
      <div className="filters">
        <div className="search"><Icon name="search" size={16} /><input aria-label="Search tasks by title" placeholder="Search by title…" value={f.q} onChange={set('q')} /></div>
        <select aria-label="Filter by status" value={f.status} onChange={set('status')}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        <select aria-label="Filter by priority" value={f.priority} onChange={set('priority')}><option value="">All priorities</option>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
        <select aria-label="Filter by course" value={f.course} onChange={set('course')}><option value="">All courses</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.code}</option>)}</select>
        <select aria-label="Sort tasks" value={f.sort} onChange={set('sort')}><option value="due">Sort: due date</option><option value="priority">Sort: priority</option></select>
      </div>
      {shown.length ? (
        <ul className="list">{shown.map((t) => <TaskItem key={t.id} task={t} />)}</ul>
      ) : (
        <Empty text={tasks.length ? 'No tasks match these filters.' : 'No tasks yet. Add your first task.'} />
      )}
      {form && <TaskForm onClose={() => setForm(false)} />}
    </>
  );
}
