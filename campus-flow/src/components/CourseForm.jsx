import { useEffect, useRef, useState } from 'react';
import Modal from './Modal.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function CourseForm({ course, onClose }) {
  const { addCourse, updateCourse } = useApp();
  const [f, setF] = useState({ name: '', code: '', instructor: '', description: '', ...course });
  const [busy, setBusy] = useState(false);
  const first = useRef(null);
  useEffect(() => { first.current?.focus(); }, []); // bonus B
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const { id, ...data } = f;
    const r = course ? await updateCourse(course.id, { ...data, id: course.id }) : await addCourse(data);
    setBusy(false);
    if (r) onClose();
  };

  return (
    <Modal title={course ? 'Edit course' : 'Add course'} onClose={onClose}>
      <form onSubmit={submit} className="form">
        <label>Name<input ref={first} required value={f.name} onChange={set('name')} /></label>
        <label>Code<input required value={f.code} onChange={set('code')} /></label>
        <label>Instructor<input required value={f.instructor} onChange={set('instructor')} /></label>
        <label>Description<textarea rows="3" value={f.description} onChange={set('description')} /></label>
        <div className="row end">
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save course'}</button>
        </div>
      </form>
    </Modal>
  );
}
