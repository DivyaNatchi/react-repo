import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import './discounts.scss';
import DiscountCard from '../DiscountCard';
import FileIcon from '../../assets/images/discount1.png';

const slides = [
  { id: 1, provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: 'End on:', date: '24 - AUG - 2024' },
  { id: 2, provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: 'End on:', date: '24 - AUG - 2024' },
  { id: 3, provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: 'End on:', date: '24 - AUG - 2024' },
  { id: 4, provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: 'End on:', date: '24 - AUG - 2024' },
  { id: 5, provider: 'NOVO CINEMA', title: '30% Off for Selected Movies', expiry: 'End on:', date: '24 - AUG - 2024' },
];

export default function DiscountPromotions({ onNavigate }) {
  const [shouldScroll, setShouldScroll] = useState(false);

  const handleSwiper = (swiper) => {
    // isLocked = true when all slides fit inside the container (no overflow)
    if (!swiper.isLocked) {
      setShouldScroll(true);
    }
  };

  return (
    <section className="discount-promotions-section section-card mb-4">
      <div className="d-flex gap-3 align-items-center justify-content-between flex-wrap">
        <h3 className="fw-bold mb-3 mb-xl-4 mt-2">Discount and Promotions</h3>
        <button type="button" className="view-all-btn" onClick={() => onNavigate('discounts')}>View All</button>
      </div>
      <Swiper
        key={shouldScroll ? 'scrolling' : 'static'}
        className="discount-swiper mt-4"
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView="auto"
        loop={shouldScroll}
        speed={3000}
        autoplay={shouldScroll ? { delay: 0, disableOnInteraction: false } : false}
        onSwiper={shouldScroll ? undefined : handleSwiper}
      >
        {slides.map((item) => (
          <SwiperSlide key={item.id}>
            <DiscountCard
              image={FileIcon}
              provider={item.provider}
              title={item.title}
              expiry={item.expiry}
              date={item.date}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
