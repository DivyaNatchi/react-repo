import './latest-news.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/scrollbar';

import { Navigation, Scrollbar } from 'swiper/modules';
import swiperPrevIcon from '../../assets/images/swiper-prev.svg';
import swiperNextIcon from '../../assets/images/swiper-next.svg';
import linkIcon from '../../assets/images/link-Icon.svg';

const newsItems = [
  {
    id: 1, type: 'main',
    image: 'https://picsum.photos/seed/news1/600/300',
    author: 'Olivia Rhye', date: '20 Jan 2022',
    title: 'title goes here title goes here title goes here title goes here',
    excerpt: 'Tempora dignissimos adipso opta odit aut est blanditis. Architecto aliquid rem. Illo tempore corporis.',
  },
  {
    id: 2, type: 'small',
    image: 'https://picsum.photos/seed/news2/200/120',
    author: 'Phoenix Baker', date: '19 Jan 2022',
    title: 'title goes here title goes here ',
    excerpt: 'Omnis sunt eveniet aliquid deserunt minus possimus et rerum quae. ',
  },
  {
    id: 3, type: 'small',
    image: 'https://picsum.photos/seed/news3/200/120',
    author: 'Lana Steiner', date: '18 Jan 2022',
    title: 'title goes here title goes here ',
    excerpt: 'Omnis sunt eveniet aliquid deserunt minus possimus et rerum quae. ',
  },
];

export default function LatestNewsSection() {
  const main = newsItems.find((n) => n.type === 'main');
  const sides = newsItems.filter((n) => n.type === 'small');

  return (
    <section className="news-section section-card" aria-labelledby="latest-news-title">
      <h3 className="fw-bold mb-3" id="latest-news-title">Latest News</h3>
      <div className="news-container">
        <Swiper className='news-swiper'
          spaceBetween={20}
          scrollbar={{ hide: true }}
          slidesPerView={1}
          navigation={{
            prevEl: '.custom-prev',
            nextEl: '.custom-next',
          }}
          modules={[Navigation, Scrollbar]}
        >
          <SwiperSlide>
            <div className="slide">
              <div className="news-grid">
                <article className="news-card-main d-flex flex-column gap-4">
                  <img src={main.image} alt={main.title} className="news-image" />
                  <div className="px-0 pb-0 pt-0 px-xl-3">
                    <p className="news-author mb-2">{main.author} &bull; {main.date}</p>
                    <a href="">
                      <h4 className="news-title fw-semibold text-dark mb-2">{main.title} <img src={linkIcon} alt="" /></h4>
                    </a>
                    <p className="news-excerpt text-muted">{main.excerpt}</p>
                  </div>
                </article>

                <div className="d-flex flex-column row-gap-4">
                  {sides.map((item) => (
                    <article key={item.id} className="news-card-small d-flex gap-3 align-items-start flex-wrap flex-lg-nowrap">
                      <img src={item.image} alt={item.title} className="news-thumb flex-shrink-0" />
                      <div className="flex-grow-1 min-w-0">
                        <p className="news-author fw-semibold mb-2">{item.author} &bull; {item.date}</p>
                        <a href="">
                          <h4 className="news-title fw-semibold text-dark mb-2">{item.title}</h4>
                        </a>
                        <p className="news-excerpt text-muted">{item.excerpt}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="slide">
              <div className="news-grid">
                <article className="news-card-main d-flex flex-column gap-4">
                  <img src={main.image} alt={main.title} className="news-image" />
                  <div className="p-3 pt-0">
                    <p className="news-author mb-2">{main.author} &bull; {main.date}</p>
                    <a href="">
                      <h4 className="news-title fw-semibold text-dark mb-2">{main.title} <img src={linkIcon} alt="" /></h4>
                    </a>
                    <p className="news-excerpt text-muted">{main.excerpt}</p>
                  </div>
                </article>

                <div className="d-flex flex-column row-gap-4">
                  {sides.map((item) => (
                    <article key={item.id} className="news-card-small d-flex gap-3 align-items-start flex-wrap flex-lg-nowrap">
                      <img src={item.image} alt={item.title} className="news-thumb flex-shrink-0" />
                      <div className="flex-grow-1 min-w-0">
                        <p className="news-author fw-semibold mb-2">{item.author} &bull; {item.date}</p>
                        <a href="">
                          <h4 className="news-title fw-semibold text-dark mb-2">{item.title}</h4>
                        </a>
                        <p className="news-excerpt text-muted">{item.excerpt}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="slide">
              <div className="news-grid">
                <article className="news-card-main d-flex flex-column gap-4">
                  <img src={main.image} alt={main.title} className="news-image" />
                  <div className="p-3 pt-0">
                    <p className="news-author mb-2">{main.author} &bull; {main.date}</p>
                    <h4 className="news-title fw-semibold text-dark mb-2">{main.title} <img src={linkIcon} alt="" /></h4>
                    <p className="news-excerpt text-muted">{main.excerpt}</p>
                  </div>
                </article>

                <div className="d-flex flex-column row-gap-4">
                  {sides.map((item) => (
                    <article key={item.id} className="news-card-small d-flex gap-2 align-items-start flex-wrap flex-lg-nowrap">
                      <img src={item.image} alt={item.title} className="news-thumb flex-shrink-0" />
                      <div className="flex-grow-1 min-w-0">
                        <p className="news-author fw-semibold mb-2">{item.author} &bull; {item.date}</p>
                        <h4 className="news-title fw-semibold text-dark mb-2">{item.title}</h4>
                        <p className="news-excerpt text-muted">{item.excerpt}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
        <div className="custom-navigation d-flex gap-3 mb-4">
          <button className="custom-prev d-flex align-items-center justify-content-center rounded-circle text-dark shadow-sm"><img src={swiperPrevIcon} alt="swiper previous" /></button>
          <button className="custom-next d-flex align-items-center justify-content-center rounded-circle text-dark shadow-sm"><img src={swiperNextIcon} alt="swiper next" /></button>
        </div>
      </div>
    </section>
  );
}
