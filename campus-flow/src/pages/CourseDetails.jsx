import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import Icon from '../components/Icons.jsx';
import CourseForm from '../components/CourseForm.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskItem from '../components/TaskItem.jsx';
import { ConfirmModal } from '../components/Modal.jsx';
import { Empty, ErrorState } from '../components/States.jsx';

export default function CourseDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const { courses, tasks, deleteCourse } = useApp();
  const [edit, setEdit] = useState(false);
  const [addTask, setAddTask] = useState(false);
  const [del, setDel] = useState(false);
  const course = courses.find((c) => String(c.id) === id);
  if (!course) return <ErrorState message="This course doesn't exist."><Link to="/courses">Back to courses</Link></ErrorState>;
  const list = tasks.filter((t) => t.courseId === course.id);

  return (
    <>
      <Link to="/courses" className="back-link"><Icon name="back" size={16} /> Courses</Link>
      <div className="row between">
        <h2>{course.name}</h2>
        <div className="row">
          <button className="btn ghost" onClick={() => setEdit(true)}><Icon name="edit" size={15} /> Edit</button>
          <button className="btn danger" onClick={() => setDel(true)}><Icon name="trash" size={15} /> Delete</button>
        </div>
      </div>
      <p className="muted"><span className="badge">{course.code}</span> {course.instructor}</p>
      <p className="description">{course.description || 'No description.'}</p>
      <div className="row between">
        <h2 className="panel-title">Tasks</h2>
        <button className="btn" onClick={() => setAddTask(true)}><Icon name="plus" size={16} /> Add task</button>
      </div>
      {list.length ? <ul className="list">{list.map((t) => <TaskItem key={t.id} task={t} showCourse={false} />)}</ul> : <Empty text="No tasks for this course yet." />}
      {edit && <CourseForm course={course} onClose={() => setEdit(false)} />}
      {addTask && <TaskForm defaultCourseId={course.id} onClose={() => setAddTask(false)} />}
      {del && (
        <ConfirmModal
          message={`Delete "${course.name}" and its ${list.length} tasks?`}
          onCancel={() => setDel(false)}
          onConfirm={async () => { if (await deleteCourse(course.id)) nav('/courses'); }}
        />
      )}
    </>
  );
}
