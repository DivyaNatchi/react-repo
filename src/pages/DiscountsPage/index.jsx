import { useState } from 'react';
import DiscountCard from '../../components/DiscountCard';
import DiscountImg from '../../assets/images/discount1.png';
import './discounts.scss';

const filters = ['All', 'Movie Offers', 'Hotel Deals', 'Travel Discounts'];

const promos = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  image: DiscountImg,
  provider: 'NOVO CINEMA',
  title: '30% Off for Selected Movies',
  expiry: 'End on:',
  date: '24 - AUG - 2024',
  category: ['Movie Offers', 'Hotel Deals', 'Movie Offers', 'Travel Discounts'][i % 4],
}));

export default function DiscountsPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? promos : promos.filter((p) => p.category === active);

  return (
    <div className="discounts-page">

      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-3">
        <div className="dir-search">
          <span className="dir-search-icon" aria-hidden="true"></span>
          <input
            type="search"
            className="dir-search-input"
            placeholder="Search"
            aria-label="Search discounts"
          />
        </div>
        <div className="d-flex align-items-center flex-wrap gap-2 fw-medium">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`dept-filter${active === f ? ' active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <hr className="dir-divider" />

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-5 g-4">
        {filtered.map((item) => (
          <div key={item.id} className="col">
            <DiscountCard
              image={item.image}
              provider={item.provider}
              title={item.title}
              expiry={item.expiry}
              date={item.date}
            />
          </div>
        ))}
      </div>

    </div>
  );
}
