import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { api } from '../api';
import { useStore } from '../context/Store';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { setAuth } = useStore();
  const nav = useNavigate();
  const { state } = useLocation();
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setError('');
    try { setAuth(await api(`/auth/${mode}`, { method: 'POST', body: f })); nav(state?.from || '/'); }
    catch (err) { setError(err.message); }
  };

  return (
    <div className="wrap auth">
      <form onSubmit={submit} className="form">
        <h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
        {mode === 'register' && <label>Full name<input required value={f.name} onChange={on('name')} /></label>}
        <label>Email<input type="email" required value={f.email} onChange={on('email')} /></label>
        <label>Password<input type="password" required minLength="6" value={f.password} onChange={on('password')} /></label>
        {error && <p className="error">{error}</p>}
        <button className="btn">{mode === 'login' ? 'Log in' : 'Sign up'}</button>
        <button type="button" className="link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Log in'}
        </button>
      </form>
    </div>
  );
}
