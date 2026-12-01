import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store';
import { BRAND } from '../api';

export default function Navbar() {
  const { count, user, logout } = useStore();
  const nav = useNavigate();
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link to="/" className="brand">{BRAND}</Link>
        <nav>
          <NavLink to="/shop">Shop</NavLink>
          {user && <NavLink to="/orders">My orders</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin">Dashboard</NavLink>}
          {user
            ? <button className="link" onClick={() => { logout(); nav('/'); }}>Log out</button>
            : <NavLink to="/login">Log in</NavLink>}
          <NavLink to="/cart" className="bag">Bag{count > 0 && <b>{count}</b>}</NavLink>
        </nav>
      </div>
    </header>
  );
}
