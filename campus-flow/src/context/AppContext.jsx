import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../api.js';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export const STATUSES = ['To Do', 'In Progress', 'Completed'];
export const PRIORITIES = ['Low', 'Medium', 'High'];

export function AppProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [c, t, p] = await Promise.all([api.get('/courses'), api.get('/tasks'), api.get('/profile')]);
      setCourses(c.data);
      setTasks(t.data);
      setProfile(p.data);
    } catch (e) {
      setError('Could not reach the API. Make sure json-server is running on port 3001 (npm run api).');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { document.documentElement.dataset.theme = profile?.theme || 'light'; }, [profile?.theme]);

  // wraps an API call: returns result or null, and sets a success/error notice
  const run = async (fn, okText) => {
    try {
      const r = await fn();
      setNotice({ type: 'success', text: okText });
      return r;
    } catch (e) {
      setNotice({ type: 'error', text: 'Request failed: ' + (e.response?.statusText || e.message) });
      return null;
    }
  };

  const addCourse = (data) => run(async () => {
    const { data: c } = await api.post('/courses', data);
    setCourses((s) => [...s, c]);
    return c;
  }, 'Course added');

  const updateCourse = (id, data) => run(async () => {
    const { data: c } = await api.put(`/courses/${id}`, data);
    setCourses((s) => s.map((x) => (x.id === c.id ? c : x)));
    return c;
  }, 'Course updated');

  const deleteCourse = (id) => run(async () => {
    await api.delete(`/courses/${id}?_dependent=tasks`);
    setCourses((s) => s.filter((x) => x.id !== id));
    setTasks((s) => s.filter((x) => x.courseId !== id));
    return true;
  }, 'Course deleted');

  const addTask = (data) => run(async () => {
    const { data: t } = await api.post('/tasks', { ...data, updatedAt: new Date().toISOString() });
    setTasks((s) => [...s, t]);
    return t;
  }, 'Task added');

  const updateTask = (id, data) => run(async () => {
    const { data: t } = await api.put(`/tasks/${id}`, { ...data, updatedAt: new Date().toISOString() });
    setTasks((s) => s.map((x) => (x.id === t.id ? t : x)));
    return t;
  }, 'Task updated');

  const setTaskStatus = (id, status) => run(async () => {
    const { data: t } = await api.patch(`/tasks/${id}`, { status, updatedAt: new Date().toISOString() });
    setTasks((s) => s.map((x) => (x.id === t.id ? t : x)));
    return t;
  }, 'Status updated');

  const deleteTask = (id) => run(async () => {
    await api.delete(`/tasks/${id}`);
    setTasks((s) => s.filter((x) => x.id !== id));
    return true;
  }, 'Task deleted');

  const saveProfile = (data) => run(async () => {
    const { data: p } = await api.put('/profile', data);
    setProfile(p);
    return p;
  }, 'Profile saved');

  const value = {
    courses, tasks, profile, loading, error, notice, setNotice, reload: load,
    addCourse, updateCourse, deleteCourse, addTask, updateTask, setTaskStatus, deleteTask, saveProfile,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
