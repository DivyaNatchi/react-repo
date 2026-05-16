import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import './discounts.scss';
import FileIcon from '../../assets/images/discount1.png';

const slides = [
  { id: 1, title: 'NOVO CINEMA', offer: '30% Off for Selected Movies', endDate: 'End on:', date: '24 - AUG - 2024' },
  { id: 2, title: 'NOVO CINEMA', offer: '30% Off for Selected Movies', endDate: 'End on:', date: '24 - AUG - 2024' },
  { id: 3, title: 'NOVO CINEMA', offer: '30% Off for Selected Movies', endDate: 'End on:', date: '24 - AUG - 2024' },
  { id: 4, title: 'NOVO CINEMA', offer: '30% Off for Selected Movies', endDate: 'End on:', date: '24 - AUG - 2024' },
  { id: 5, title: 'NOVO CINEMA', offer: '30% Off for Selected Movies', endDate: 'End on:', date: '24 - AUG - 2024' },
];

function SlideCard({ item }) {
  return (
    <div className="list-item position-relative">
      <div className="image w-100"><img className="img-fluid" src={FileIcon} alt="" /></div>
      <div className="content">
        <h5 className="title fw-semibold mb-2">{item.title}</h5>
        <h4 className="offer fw-semibold mb-2">{item.offer}</h4>
        <p className="end-date fw-semibold mb-0">
          {item.endDate} <strong className="discount-date fw-bold">{item.date}</strong>
        </p>
      </div>
    </div>
  );
}

export default function DiscountPromotions() {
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
        <a href="" className="view-all-btn">View All</a>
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
            <SlideCard item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
