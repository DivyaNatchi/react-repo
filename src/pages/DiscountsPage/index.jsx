import { useState } from 'react';
import './discounts.scss';

const filters = ['All', 'Movie Offers', 'Hotel Deals', 'Travel Discounts'];

const promos = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  image: `https://picsum.photos/seed/promo${i + 1}/300/200`,
  provider: 'NOVO CINEMA',
  title: '30% Off for Selected Movies',
  expiry: '24 - AUG - 2024',
  category: ['Movie Offers', 'Hotel Deals', 'Movie Offers', 'Travel Discounts'][i % 4],
}));

export default function DiscountsPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? promos : promos.filter((p) => p.category === active);

  return (
    <div className="discounts-page">
      <div className="d-flex align-items-center gap-3 flex-wrap mb-2">
        <div className="flex-grow-1" style={{ maxWidth: 320 }}>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}>🔍</span>
            <input
              type="search"
              placeholder="Search"
              aria-label="Search discounts"
              style={{ width: '100%', height: 38, border: '1.5px solid #E2E8F0', borderRadius: 100, paddingLeft: 36, paddingRight: 12, fontSize: '0.875rem', outline: 'none', background: '#fff' }}
            />
          </div>
        </div>
        <div className="filter-tabs">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-tab${active === f ? ' active' : ''}`}
              onClick={() => setActive(f)}
              type="button"
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="discounts-page-grid">
        {filtered.map((item) => (
          <article key={item.id} className="promo-card">
            <img src={item.image} alt={item.title} className="promo-image" />
            <div className="promo-body">
              <div className="promo-provider">{item.provider}</div>
              <div className="promo-title">{item.title}</div>
              <div className="promo-expiry">End on: <strong>{item.expiry}</strong></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
