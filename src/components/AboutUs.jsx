import { useEffect, useRef } from 'react';

const trust = [
  { icon: '🏆', label: '#1 Luxury Real Estate Agency — Forbes 2023' },
  { icon: '🌍', label: 'Operating in 28 cities across 6 countries' },
  { icon: '⭐', label: '4.97 average rating across 3,000+ reviews' },
  { icon: '🤝', label: 'Partnered with Christie\'s International' },
];

export default function AboutUs() {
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
    <section className="about" id="about" ref={sectionRef}>
      <div className="about__image-col">
        <div className="about__img-main reveal">
          <img
            src="https://images.unsplash.com/photo-1560472355-536de3962603?w=700&q=80"
            alt="Modern luxury interior"
          />
        </div>
        <div className="about__img-float reveal">
          <img
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80"
            alt="Agent team"
          />
          <div className="about__award">
            <span className="award-year">18</span>
            <span className="award-label">Years of<br/>Excellence</span>
          </div>
        </div>
      </div>

      <div className="about__text-col">
        <div className="section-label reveal">About ElevateRealty</div>
        <h2 className="section-title reveal">
          We Turn <em>Aspirations</em><br />Into Addresses
        </h2>
        <p className="about__p reveal">
          Founded in 2008 in New York, ElevateRealty has grown from a boutique agency
          into one of the world's most recognized luxury real estate brands. We believe
          that finding the right home is a deeply personal journey — and we're honored
          to walk that path with you.
        </p>
        <p className="about__p reveal">
          Our team of 200+ certified specialists spans every major metropolitan market.
          Whether you're a first-time buyer or seasoned investor, we tailor every
          interaction to your unique goals.
        </p>

        <div className="about__trust reveal">
          {trust.map((t) => (
            <div className="trust-item" key={t.label}>
              <span className="trust-icon">{t.icon}</span>
              <span>{t.label}</span>
            </div>
          ))}
        </div>

        <div className="about__cta reveal">
          <a href="#contact" className="btn btn--primary">Meet Our Team</a>
          <a href="#process" className="btn btn--outline">How We Work</a>
        </div>
      </div>
    </section>
  );
}
