import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, CATEGORIES } from '../api';
import Silhouette from '../components/Silhouette';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  useEffect(() => { api('/products?featured=true').then(setFeatured).catch(() => {}); }, []);
  const hero = featured[0]?.color || '#0E2F2C';

  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <h1>Modest, made to move.</h1>
          <p>Abayas in fluid crepe, nida and satin silk, cut to drape well and designed to be worn every day.</p>
          <div className="row">
            <Link to="/shop" className="btn">Shop abayas</Link>
            <Link to="/shop?category=Occasion" className="btn ghost">Occasion wear</Link>
          </div>
        </div>
        <div className="arch"><div className="arch-in"><Silhouette color={hero === '#0E2F2C' ? '#F2F5F3' : hero} light /></div></div>
      </section>

      <section className="wrap cats">
        {CATEGORIES.map((c) => <Link key={c} to={`/shop?category=${encodeURIComponent(c)}`}>{c}</Link>)}
      </section>

      <section className="wrap sec">
        <div className="sec-head"><h2>Featured this season</h2><Link to="/shop">See everything</Link></div>
        {featured.length === 0 ? <p className="empty">Loading the collection…</p>
          : <div className="grid">{featured.map((p) => <ProductCard key={p._id} p={p} />)}</div>}
      </section>

      <section className="wrap promise">
        <div><h3>Made to measure sizing</h3><p>Lengths from 52 to 60 inches, so the hem sits where it should.</p></div>
        <div><h3>Delivery in 3 to 5 days</h3><p>Pay when your abayas arrive, with cash on delivery.</p></div>
        <div><h3>7-day exchange</h3><p>Wrong size? Swap it for another within a week.</p></div>
      </section>
    </>
  );
}
