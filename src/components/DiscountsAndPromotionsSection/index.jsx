import './discounts.scss';

const discounts = [
  { id: 1, image: 'https://picsum.photos/seed/novo/300/200',   provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: '24 - AUG - 2024' },
  { id: 2, image: 'https://picsum.photos/seed/hilton/300/200', provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: '24 - AUG - 2024' },
  { id: 3, image: 'https://picsum.photos/seed/sale/300/200',   provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: '24 - AUG - 2024' },
  { id: 4, image: 'https://picsum.photos/seed/alif/300/200',   provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: '24 - AUG - 2024' },
];

export default function DiscountsAndPromotionsSection() {
  return (
    <section className="discounts-section p-3" aria-labelledby="discounts-title">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="fw-semibold mb-0" id="discounts-title">Discount and Promotions</h3>
        <button className="btn btn-warning btn-sm rounded-pill fw-semibold px-3" type="button">View All</button>
      </div>
      <div className="row g-3">
        {discounts.map((item) => (
          <div key={item.id} className="col-3">
            <article className="discount-card">
              <img src={item.image} alt={item.title} className="discount-image" />
              <div className="p-2">
                <div className="discount-provider mb-1">{item.provider}</div>
                <div className="discount-title mb-1">{item.title}</div>
                <div className="discount-expiry">📅 End on: <strong>{item.expiry}</strong></div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
