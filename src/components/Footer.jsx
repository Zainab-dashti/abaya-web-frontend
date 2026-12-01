import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api, BRAND } from '../api';
import { useStore } from '../context/Store';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { notify } = useStore();
  const submit = async (e) => {
    e.preventDefault();
    try { await api('/subscribers', { method: 'POST', body: { email } }); notify('You are subscribed'); setEmail(''); }
    catch (err) { notify(err.message); }
  };
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div><h4>{BRAND}</h4><p>Abayas designed for everyday grace.</p></div>
        <div><h4>Shop</h4><Link to="/shop">All abayas</Link><Link to="/shop?category=Occasion">Occasion wear</Link><Link to="/shop?category=Everyday">Everyday</Link></div>
        <form onSubmit={submit}>
          <h4>New arrivals, first</h4>
          <div className="row"><input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} /><button className="btn">Subscribe</button></div>
        </form>
      </div>
      <p className="copy">© {new Date().getFullYear()} {BRAND} Abayas</p>
    </footer>
  );
}
