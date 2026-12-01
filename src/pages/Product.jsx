import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, money } from '../api';
import { useStore } from '../context/Store';
import Silhouette from '../components/Silhouette';

export default function Product() {
  const { id } = useParams();
  const nav = useNavigate();
  const { addToCart } = useStore();
  const [p, setP] = useState(null);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => { api(`/products/${id}`).then((d) => { setP(d); setSize(d.sizes[0]); }).catch((e) => setError(e.message)); }, [id]);

  if (error) return <p className="wrap empty">{error}</p>;
  if (!p) return <p className="wrap empty">Loading…</p>;

  return (
    <div className="wrap detail">
      <div className="window big" style={{ '--c': p.color }}>
        {p.image ? <img src={p.image} alt={p.name} /> : <Silhouette color={p.color} />}
      </div>
      <div>
        <p className="muted">{p.category}</p>
        <h1>{p.name}</h1>
        <p className="price">{money(p.price)}</p>
        <p>{p.description}</p>
        <p className="muted"><i className="dot" style={{ background: p.color }} /> {p.colorName}</p>
        <h4>Length (inches)</h4>
        <div className="chips">{p.sizes.map((s) => <button key={s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}</div>
        <h4>Quantity</h4>
        <div className="qty">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Fewer">−</button><span>{qty}</span>
          <button onClick={() => setQty(Math.min(p.stock, qty + 1))} aria-label="More">+</button>
        </div>
        <div className="row">
          <button className="btn" disabled={p.stock === 0} onClick={() => addToCart(p, size, qty)}>{p.stock === 0 ? 'Sold out' : 'Add to bag'}</button>
          <button className="btn ghost" disabled={p.stock === 0} onClick={() => { addToCart(p, size, qty); nav('/cart'); }}>Buy now</button>
        </div>
        {p.stock > 0 && p.stock < 6 && <p className="muted">Only {p.stock} left.</p>}
      </div>
    </div>
  );
}
