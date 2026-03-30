import { useEffect, useRef, useState } from 'react';

const reviews = [
  {
    id: 1,
    name: 'Sophia Williams',
    role: 'Bought a Villa · Beverly Hills',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&q=80',
    rating: 5,
    text: 'ElevateRealty turned what I thought would be a stressful process into something genuinely enjoyable. My agent Marcus found us the perfect home in three weeks. The attention to detail was extraordinary.',
  },
  {
    id: 2,
    name: 'James Thornton',
    role: 'Invested in Commercial · Chicago',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80',
    rating: 5,
    text: "I've worked with several agencies over my 20-year investment career. ElevateRealty's market intelligence team is on a completely different level. My portfolio grew 34% in the first year.",
  },
  {
    id: 3,
    name: 'Priya Mehra',
    role: 'Rented a Penthouse · Manhattan',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&q=80',
    rating: 5,
    text: 'From the very first call, I felt like a priority. The virtual tour technology was flawless, and the lease process took less than a week. I cannot recommend them highly enough.',
  },
  {
    id: 4,
    name: 'Daniel Ortega',
    role: 'Sold a Luxury Home · Miami',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80',
    rating: 5,
    text: 'My listing sold 18% above asking price in four days. The marketing strategy they deployed — from drone photography to their private client network — was miles ahead of any other agency.',
  },
];

function Stars({ count }) {
  return (
    <div className="stars">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('revealed')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="testimonials" ref={sectionRef}>
      <div className="testimonials__header">
        <div className="section-label reveal">Client Stories</div>
        <h2 className="section-title reveal">
          Words That<br /><em>Mean Everything</em>
        </h2>
      </div>

      <div className="testimonials__layout">
        <div className="testimonials__featured reveal">
          <div className="testi-card testi-card--large">
            <div className="testi-card__quote">"</div>
            <Stars count={reviews[active].rating} />
            <p className="testi-card__text">{reviews[active].text}</p>
            <div className="testi-card__author">
              <img src={reviews[active].avatar} alt={reviews[active].name} />
              <div>
                <strong>{reviews[active].name}</strong>
                <span>{reviews[active].role}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="testimonials__stack reveal">
          {reviews.map((r, i) => (
            <button
              key={r.id}
              className={`testi-mini ${i === active ? 'testi-mini--active' : ''}`}
              onClick={() => setActive(i)}
            >
              <img src={r.avatar} alt={r.name} />
              <div>
                <strong>{r.name}</strong>
                <span>{r.role}</span>
              </div>
              <Stars count={r.rating} />
            </button>
          ))}
        </div>
      </div>

      <div className="testimonials__dots reveal">
        {reviews.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === active ? 'dot--active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`Review ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
