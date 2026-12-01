import { Link } from 'react-router-dom';
import { useStore } from '../context/Store';
import { money } from '../api';
import Silhouette from '../components/Silhouette';

export default function Cart() {
  const { cart, setQty, removeItem, total } = useStore();
  if (!cart.length) return <div className="wrap empty"><p>Your bag is empty.</p><Link to="/shop" className="btn">Browse abayas</Link></div>;
  return (
    <div className="wrap sec">
      <h1 className="page-title">Your bag</h1>
      <div className="cart">
        <div>
          {cart.map((i) => (
            <div className="line" key={i._id + i.size}>
              <div className="window mini" style={{ '--c': i.color }}>{i.image ? <img src={i.image} alt="" /> : <Silhouette color={i.color} />}</div>
              <div><h3>{i.name}</h3><p className="muted">Length {i.size}</p>
                <div className="qty">
                  <button onClick={() => setQty(i._id, i.size, i.qty - 1)} aria-label="Fewer">−</button><span>{i.qty}</span>
                  <button onClick={() => setQty(i._id, i.size, i.qty + 1)} aria-label="More">+</button>
                </div>
              </div>
              <div className="right"><strong>{money(i.price * i.qty)}</strong><button className="link" onClick={() => removeItem(i._id, i.size)}>Remove</button></div>
            </div>
          ))}
        </div>
        <aside className="summary">
          <h3>Order summary</h3>
          <p><span>Subtotal</span><strong>{money(total)}</strong></p>
          <p><span>Delivery</span><strong>Free</strong></p>
          <p className="grand"><span>Total</span><strong>{money(total)}</strong></p>
          <Link to="/checkout" className="btn block">Go to checkout</Link>
        </aside>
      </div>
    </div>
  );
}
