import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import Icon from '../components/Icons.jsx';
import CourseForm from '../components/CourseForm.jsx';
import { ConfirmModal } from '../components/Modal.jsx';
import { Empty } from '../components/States.jsx';

export default function Courses() {
  const { courses, tasks, deleteCourse } = useApp();
  const [form, setForm] = useState(null); // null | {} | course
  const [del, setDel] = useState(null);
  const [q, setQ] = useState('');
  const shown = courses.filter((c) => (c.name + c.code + c.instructor).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <div className="row between">
        <h2>Courses</h2>
        <button className="btn" onClick={() => setForm({})}><Icon name="plus" size={16} /> Add course</button>
      </div>
      <div className="search"><Icon name="search" size={16} /><input aria-label="Search courses" placeholder="Search courses…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      {shown.length === 0 ? (
        <Empty text={courses.length ? 'No courses match your search.' : 'No courses yet. Add your first course.'} />
      ) : (
        <div className="grid cards">
          {shown.map((c) => (
            <article className="card" key={c.id}>
              <span className="badge">{c.code}</span>
              <Link to={`/courses/${c.id}`} className="title">{c.name}</Link>
              <p className="muted small">{c.instructor}</p>
              <p className="small">{tasks.filter((t) => t.courseId === c.id).length} tasks</p>
              <div className="row actions">
                <button className="btn ghost" onClick={() => setForm(c)}><Icon name="edit" size={15} /> Edit</button>
                <button className="btn danger" onClick={() => setDel(c)}><Icon name="trash" size={15} /> Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
      {form && <CourseForm course={form.id ? form : null} onClose={() => setForm(null)} />}
      {del && (
        <ConfirmModal
          message={`Delete "${del.name}" and all of its tasks? This can't be undone.`}
          onCancel={() => setDel(null)}
          onConfirm={async () => { await deleteCourse(del.id); setDel(null); }}
        />
      )}
    </>
  );
}
