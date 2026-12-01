import { Link } from 'react-router-dom';
import Silhouette from './Silhouette';
import { money } from '../api';

export default function ProductCard({ p }) {
  return (
    <Link to={`/product/${p._id}`} className="card">
      <div className="window" style={{ '--c': p.color }}>
        {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <Silhouette color={p.color} />}
        {p.stock === 0 && <span className="tag">Sold out</span>}
      </div>
      <h3>{p.name}</h3>
      <p><span>{p.colorName}</span><strong>{money(p.price)}</strong></p>
    </Link>
  );
}
