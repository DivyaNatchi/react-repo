import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import './staff-directory.scss';
import Staff1 from '../../assets/images/staff-img1.png';
import swiperPrevIcon from '../../assets/images/swiper-prev.svg';
import swiperNextIcon from '../../assets/images/swiper-next.svg';


export default function StaffDirectory({ onNavigate }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="staff-directory-section mb-4 bg-white">
      <div className="inner-content">
        <h3 className="fw-bold mb-3 text-white">Staff Directory</h3>
        <form action="">
          <input type="text" className='form-control mb-0' placeholder='Search' />
        </form>
        <div className="position-relative">
          <Swiper
            className="staff-directory-swiper mt-4"
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
          >
            <SwiperSlide>
              <div className="staff-block">
                <img className="staff-img mx-auto d-block" src={Staff1} alt="" />
                <div className="name fw-bold mt-2 text-charcoal">Dr. Ahmed Mohammed</div>
                <ul className='list-inline d-flex flex-wrap staff-info text-dim'>
                  <li>Chief Information Officer</li>
                  <li>Information Technology</li>
                </ul>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="staff-block">
                <img className="staff-img mx-auto d-block" src={Staff1} alt="" />
                <div className="name fw-bold mt-2 text-charcoal">Dr. Ahmed Mohammed</div>
                <ul className='list-inline d-flex flex-wrap staff-info text-dim'>
                  <li>Chief Information Officer</li>
                  <li>Information Technology</li>
                </ul>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="staff-block">
                <img className="staff-img mx-auto d-block" src={Staff1} alt="" />
                <div className="name fw-bold mt-2 text-charcoal">Dr. Ahmed Mohammed</div>
                <ul className='list-inline d-flex flex-wrap staff-info text-dim'>
                  <li>Chief Information Officer</li>
                  <li>Information Technology</li>
                </ul>
              </div>
            </SwiperSlide>
          </Swiper>
          <div className="custom-navigation d-flex gap-3 mb-4">
            <button ref={prevRef} className="custom-prev shadow-sm"><img src={swiperPrevIcon} alt="swiper previous" /></button>
            <button ref={nextRef} className="custom-next shadow-sm"><img src={swiperNextIcon} alt="swiper next" /></button>
          </div>
        </div>
        <button type="button" className="view-all-btn w-100 d-block text-center" onClick={() => onNavigate('directory')}>View All Employee</button>

      </div>
    </section>
  );
}

