import { useEffect, useRef, useState } from 'react';
import Modal from './Modal.jsx';
import { useApp, STATUSES, PRIORITIES } from '../context/AppContext.jsx';

export default function TaskForm({ task, defaultCourseId, onClose }) {
  const { courses, addTask, updateTask } = useApp();
  const [f, setF] = useState({
    title: '', description: '', courseId: defaultCourseId ?? courses[0]?.id ?? '',
    dueDate: '', priority: 'Medium', status: 'To Do', ...task,
  });
  const [busy, setBusy] = useState(false);
  const first = useRef(null);
  useEffect(() => { first.current?.focus(); }, []); // bonus B
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const data = { ...f, courseId: Number(f.courseId) };
    const r = task ? await updateTask(task.id, data) : await addTask(data);
    setBusy(false);
    if (r) onClose();
  };

  if (!courses.length)
    return (
      <Modal title="Add task" onClose={onClose}>
        <p>Add a course first, then you can attach tasks to it.</p>
        <div className="row end"><button className="btn" onClick={onClose}>OK</button></div>
      </Modal>
    );

  return (
    <Modal title={task ? 'Edit task' : 'Add task'} onClose={onClose}>
      <form onSubmit={submit} className="form">
        <label>Title<input ref={first} required value={f.title} onChange={set('title')} /></label>
        <label>Description<textarea rows="3" value={f.description} onChange={set('description')} /></label>
        <label>Course
          <select value={f.courseId} onChange={set('courseId')}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.code} – {c.name}</option>)}
          </select>
        </label>
        <label>Due date<input type="date" required value={f.dueDate} onChange={set('dueDate')} /></label>
        <div className="row">
          <label className="grow">Priority
            <select value={f.priority} onChange={set('priority')}>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
          </label>
          <label className="grow">Status
            <select value={f.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
        </div>
        <div className="row end">
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save task'}</button>
        </div>
      </form>
    </Modal>
  );
}
