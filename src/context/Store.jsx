import { createContext, useContext, useEffect, useState } from 'react';

const Ctx = createContext();
export const useStore = () => useContext(Ctx);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('cart', []));
  const [auth, setAuth] = useState(() => load('auth', null)); // { token, user }
  const [toast, setToast] = useState('');

  useEffect(() => localStorage.setItem('cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('auth', JSON.stringify(auth)), [auth]);

  const notify = (m) => { setToast(m); setTimeout(() => setToast(''), 2200); };

  const addToCart = (p, size, qty = 1) => {
    setCart((c) => {
      const i = c.findIndex((x) => x._id === p._id && x.size === size);
      if (i > -1) { const n = [...c]; n[i] = { ...n[i], qty: n[i].qty + qty }; return n; }
      return [...c, { _id: p._id, name: p.name, price: p.price, color: p.color, image: p.image, size, qty }];
    });
    notify('Added to your bag');
  };
  const setQty = (id, size, qty) => setCart((c) => c.map((x) => (x._id === id && x.size === size ? { ...x, qty: Math.max(1, qty) } : x)));
  const removeItem = (id, size) => setCart((c) => c.filter((x) => !(x._id === id && x.size === size)));

  const value = {
    cart, addToCart, setQty, removeItem, clearCart: () => setCart([]),
    total: cart.reduce((s, x) => s + x.price * x.qty, 0),
    count: cart.reduce((s, x) => s + x.qty, 0),
    auth, user: auth?.user, token: auth?.token, setAuth, logout: () => setAuth(null),
    toast, notify,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
