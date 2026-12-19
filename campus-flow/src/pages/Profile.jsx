import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';

export default function Profile() {
  const { profile, saveProfile } = useApp();
  const [f, setF] = useState(profile);
  const [busy, setBusy] = useState(false);
  const first = useRef(null);
  useEffect(() => { first.current?.focus(); }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    await saveProfile(f);
    setBusy(false);
  };

  return (
    <>
      <div className="panel profile-head">
        <span className="avatar xl" aria-hidden="true">{(profile.name || 'U').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}</span>
        <div><strong>{profile.name}</strong><p className="muted small">{profile.email}</p></div>
      </div>
      <form onSubmit={submit} className="form panel narrow">
        <label>Name<input ref={first} required value={f.name} onChange={set('name')} /></label>
        <label>Email<input type="email" required value={f.email} onChange={set('email')} /></label>
        <label>University<input value={f.university} onChange={set('university')} /></label>
        <label>Major<input value={f.major} onChange={set('major')} /></label>
        <fieldset className="segmented">
          <legend>Theme</legend>
          {['light', 'dark'].map((t) => (
            <label key={t} className={f.theme === t ? 'on' : ''}>
              <input type="radio" name="theme" value={t} checked={f.theme === t} onChange={set('theme')} />{t === 'light' ? 'Light' : 'Dark'}
            </label>
          ))}
        </fieldset>
        <div className="row end"><button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>
      </form>
    </>
  );
}
