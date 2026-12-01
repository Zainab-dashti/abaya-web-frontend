import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, money, CATEGORIES } from '../api';
import { useStore } from '../context/Store';

const blank = { name: '', price: '', category: CATEGORIES[0], color: '#0E2F2C', colorName: '', sizes: '52,54,56,58', image: '', stock: 20, description: '', featured: false };
const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export default function Admin() {
  const { user, token, notify } = useStore();
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [f, setF] = useState(blank);
  const on = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const refresh = () => {
    api('/products').then(setProducts);
    api('/orders', { token }).then(setOrders).catch(() => {});
  };
  useEffect(() => { if (user?.role === 'admin') refresh(); }, [user]);

  if (user?.role !== 'admin') return <div className="wrap empty"><p>This page is for store admins.</p><Link to="/login" className="btn">Log in</Link></div>;

  const add = async (e) => {
    e.preventDefault();
    try {
      await api('/products', { method: 'POST', token, body: { ...f, price: +f.price, stock: +f.stock, sizes: f.sizes.split(',').map((s) => s.trim()).filter(Boolean) } });
      setF(blank); notify('Product added'); refresh();
    } catch (err) { notify(err.message); }
  };
  const del = async (id) => { if (confirm('Delete this product?')) { await api(`/products/${id}`, { method: 'DELETE', token }); notify('Product deleted'); refresh(); } };
  const setStatus = async (id, status) => { await api(`/orders/${id}`, { method: 'PUT', token, body: { status } }); notify('Order updated'); refresh(); };

  return (
    <div className="wrap sec">
      <h1 className="page-title">Dashboard</h1>
      <div className="chips">
        <button className={tab === 'products' ? 'on' : ''} onClick={() => setTab('products')}>Products ({products.length})</button>
        <button className={tab === 'orders' ? 'on' : ''} onClick={() => setTab('orders')}>Orders ({orders.length})</button>
      </div>

      {tab === 'products' ? (
        <>
          <form className="form admin-form" onSubmit={add}>
            <h3>Add a product</h3>
            <div className="two">
              <label>Name<input required value={f.name} onChange={on('name')} /></label>
              <label>Price<input required type="number" min="0" value={f.price} onChange={on('price')} /></label>
              <label>Category<select value={f.category} onChange={on('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label>Stock<input type="number" min="0" value={f.stock} onChange={on('stock')} /></label>
              <label>Colour name<input required value={f.colorName} onChange={on('colorName')} /></label>
              <label>Colour<input type="color" value={f.color} onChange={on('color')} /></label>
              <label>Lengths (comma separated)<input value={f.sizes} onChange={on('sizes')} /></label>
              <label>Image URL (optional)<input value={f.image} onChange={on('image')} /></label>
            </div>
            <label>Description<textarea rows="2" value={f.description} onChange={on('description')} /></label>
            <label className="check"><input type="checkbox" checked={f.featured} onChange={on('featured')} /> Show on the home page</label>
            <button className="btn">Add product</button>
          </form>
          <div className="table">
            {products.map((p) => (
              <div className="trow" key={p._id}>
                <span><i className="dot" style={{ background: p.color }} /> {p.name}</span><span>{p.category}</span><span>{money(p.price)}</span><span>{p.stock} in stock</span>
                <button className="link" onClick={() => del(p._id)}>Delete</button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="table">
          {orders.length === 0 && <p className="empty">No orders yet.</p>}
          {orders.map((o) => (
            <div className="order" key={o._id}>
              <div className="order-top">
                <strong>{o.user?.name || 'Customer'}</strong><span className="muted">{new Date(o.createdAt).toLocaleString()}</span><strong>{money(o.total)}</strong>
                <select value={o.status} onChange={(e) => setStatus(o._id, e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
              </div>
              <p className="muted">{o.shipping.name} · {o.shipping.phone} · {o.shipping.address}, {o.shipping.city}</p>
              {o.items.map((i, k) => <p key={k} className="muted">{i.name} · Length {i.size} · × {i.qty}</p>)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
