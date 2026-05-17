import './discount-card.scss';

export default function DiscountCard({ image, provider, title, expiry, date }) {
  return (
    <div className="discount-card position-relative">
      <div className="discount-card-image">
        <img src={image} alt="" className="discount-card-img" />
      </div>
      <div className="discount-card-content">
        <div className="discount-card-provider fw-semibold">{provider}</div>
        <div className="discount-card-title fw-semibold">{title}</div>
        <div className="discount-card-expiry fw-semibold">
          {expiry} <strong className="discount-card-date fw-bold">{date}</strong>
        </div>
      </div>
    </div>
  );
}
