import { useEffect, useRef } from 'react';

const categories = [
  {
    name: 'Villas',
    count: '340 Properties',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80',
    desc: 'Spacious private retreats',
  },
  {
    name: 'Apartments',
    count: '820 Properties',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&q=80',
    desc: 'Modern urban living',
  },
  {
    name: 'Commercial',
    count: '190 Properties',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&q=80',
    desc: 'Premium office spaces',
  },
  {
    name: 'Luxury Homes',
    count: '210 Properties',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=500&q=80',
    desc: 'Extraordinary residences',
  },
];

export default function PropertyCategories() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('revealed')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="categories" ref={sectionRef}>
      <div className="categories__header">
        <div className="section-label reveal">Explore By Type</div>
        <h2 className="section-title reveal">
          Browse Our<br /><em>Property Categories</em>
        </h2>
      </div>

      <div className="categories__grid">
        {categories.map((cat, i) => (
          <a
            href="#"
            className={`cat-card reveal reveal--delay-${i % 2}`}
            key={cat.name}
            style={{ '--card-index': i }}
          >
            <img src={cat.image} alt={cat.name} className="cat-card__img" loading="lazy" />
            <div className="cat-card__gradient" />
            <div className="cat-card__content">
              <span className="cat-card__count">{cat.count}</span>
              <h3 className="cat-card__name">{cat.name}</h3>
              <p className="cat-card__desc">{cat.desc}</p>
              <div className="cat-card__arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
