import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, money } from '../api';
import { useStore } from '../context/Store';

export default function Checkout() {
  const { cart, total, user, token, clearCart, notify } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ name: user?.name || '', phone: '', address: '', city: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });

  if (!user) return <div className="wrap empty"><p>Log in to place your order.</p><Link to="/login" state={{ from: '/checkout' }} className="btn">Log in or sign up</Link></div>;
  if (!cart.length) return <div className="wrap empty"><p>Your bag is empty.</p><Link to="/shop" className="btn">Browse abayas</Link></div>;

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError('');
    try {
      await api('/orders', { method: 'POST', token, body: { shipping: f, items: cart.map((i) => ({ product: i._id, qty: i.qty, size: i.size })) } });
      clearCart(); notify('Order placed. Thank you!'); nav('/orders');
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <div className="wrap sec">
      <h1 className="page-title">Checkout</h1>
      <div className="cart">
        <form onSubmit={submit} className="form">
          <label>Full name<input required value={f.name} onChange={on('name')} /></label>
          <label>Phone number<input required value={f.phone} onChange={on('phone')} /></label>
          <label>Delivery address<textarea required rows="3" value={f.address} onChange={on('address')} /></label>
          <label>City<input required value={f.city} onChange={on('city')} /></label>
          <p className="muted">Payment: cash on delivery.</p>
          {error && <p className="error">{error}</p>}
          <button className="btn" disabled={busy}>{busy ? 'Placing order…' : `Place order · ${money(total)}`}</button>
        </form>
        <aside className="summary">
          <h3>In your bag</h3>
          {cart.map((i) => <p key={i._id + i.size}><span>{i.name} × {i.qty}</span><strong>{money(i.price * i.qty)}</strong></p>)}
          <p className="grand"><span>Total</span><strong>{money(total)}</strong></p>
        </aside>
      </div>
    </div>
  );
}
