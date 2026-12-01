import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, money } from '../api';
import { useStore } from '../context/Store';

export default function Orders() {
  const { token, user } = useStore();
  const [orders, setOrders] = useState(null);
  useEffect(() => { if (token) api('/orders/mine', { token }).then(setOrders).catch(() => setOrders([])); }, [token]);

  if (!user) return <div className="wrap empty"><p>Log in to see your orders.</p><Link to="/login" className="btn">Log in</Link></div>;
  if (!orders) return <p className="wrap empty">Loading…</p>;
  return (
    <div className="wrap sec">
      <h1 className="page-title">My orders</h1>
      {orders.length === 0 ? <p className="empty">You have not placed an order yet.</p> : orders.map((o) => (
        <div className="order" key={o._id}>
          <div className="order-top"><strong>{new Date(o.createdAt).toLocaleDateString()}</strong><span className={`status ${o.status}`}>{o.status}</span><strong>{money(o.total)}</strong></div>
          {o.items.map((i, k) => <p key={k} className="muted">{i.name} · Length {i.size} · × {i.qty}</p>)}
        </div>
      ))}
    </div>
  );
}
