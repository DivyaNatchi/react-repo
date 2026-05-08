import './styles.scss';

const newsItems = [
  {
    id: 1, type: 'main',
    image: 'https://picsum.photos/seed/news1/600/300',
    author: 'Olivia Rhye', date: '20 Jan 2022',
    title: 'Title Goes Here Title Goes Here Title Goes Here',
    excerpt: 'Tempora dignissimos adipso opta odit aut est blanditis. Architecto aliquid rem. Illo tempore corporis.',
  },
  {
    id: 2, type: 'small',
    image: 'https://picsum.photos/seed/news2/200/120',
    author: 'Phoenix Baker', date: '19 Jan 2022',
    title: 'Title Goes Here Title Goes Here',
    excerpt: 'Omnis sunt eveniet aliquid deserunt minus possimus et rerum quae.',
  },
  {
    id: 3, type: 'small',
    image: 'https://picsum.photos/seed/news3/200/120',
    author: 'Lana Steiner', date: '18 Jan 2022',
    title: 'Title Goes Here Title Goes Here',
    excerpt: 'Officia tempore consectetur sed sint voluptatibus rerum qui maiores.',
  },
];

export default function LatestNewsSection() {
  const main = newsItems.find((n) => n.type === 'main');
  const sides = newsItems.filter((n) => n.type === 'small');

  return (
    <section className="news-section p-3" aria-labelledby="latest-news-title">
      <h3 className="fw-semibold mb-3" id="latest-news-title">Latest News</h3>
      <div className="news-grid">
        <article className="news-card-main">
          <img src={main.image} alt={main.title} className="news-image" />
          <div className="p-3">
            <p className="news-author mb-1">{main.author} &bull; {main.date}</p>
            <h4 className="news-title mb-1">{main.title}</h4>
            <p className="news-excerpt">{main.excerpt}</p>
          </div>
        </article>

        <div className="d-flex flex-column gap-2">
          {sides.map((item) => (
            <article key={item.id} className="news-card-small d-flex gap-2 p-2 align-items-start">
              <img src={item.image} alt={item.title} className="news-thumb" />
              <div className="flex-grow-1 min-w-0">
                <p className="news-author mb-1">{item.author} &bull; {item.date}</p>
                <h4 className="news-title mb-1">{item.title}</h4>
                <p className="news-excerpt">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
