import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const category = params.get('category') || '';
  const sort = params.get('sort') || 'new';
  const search = params.get('search') || '';

  const set = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n); };

  useEffect(() => {
    setItems(null);
    api(`/products?${new URLSearchParams({ category, sort, search })}`).then(setItems).catch((e) => setError(e.message));
  }, [category, sort, search]);

  return (
    <div className="wrap sec">
      <h1 className="page-title">Shop abayas</h1>
      <div className="filters">
        <div className="chips">
          <button className={!category ? 'on' : ''} onClick={() => set('category', '')}>All</button>
          {CATEGORIES.map((c) => <button key={c} className={category === c ? 'on' : ''} onClick={() => set('category', c)}>{c}</button>)}
        </div>
        <input placeholder="Search abayas" defaultValue={search} onKeyDown={(e) => e.key === 'Enter' && set('search', e.target.value)} />
        <select value={sort} onChange={(e) => set('sort', e.target.value)} aria-label="Sort">
          <option value="new">Newest</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option>
        </select>
      </div>
      {error ? <p className="empty">{error}. Check that the backend is running.</p>
        : !items ? <p className="empty">Loading…</p>
        : items.length === 0 ? <p className="empty">No abayas match your filters. Try clearing the search.</p>
        : <div className="grid">{items.map((p) => <ProductCard key={p._id} p={p} />)}</div>}
    </div>
  );
}
