import { useEffect, useRef } from 'react';

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    number: '01',
    title: 'Verified & Trusted Listings',
    desc: 'Every property in our portfolio undergoes a rigorous 12-point verification process. No surprises, no hidden fees — just transparent, trustworthy real estate.',
    accent: 'gold',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4l3 3"/>
      </svg>
    ),
    number: '02',
    title: 'Dedicated Agent Support',
    desc: 'A personal advisor is available 7 days a week — from your first search to handing over the keys. We move at your pace, not ours.',
    accent: 'blue',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    number: '03',
    title: 'Market Intelligence',
    desc: 'Powered by real-time data and 18 years of market experience, our insights help you buy smarter, invest confidently, and never overpay.',
    accent: 'emerald',
  },
];

export default function WhyChooseUs() {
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
    <section className="why" ref={sectionRef}>
      <div className="why__bg-text" aria-hidden="true">WHY US</div>
      <div className="why__container">
        <div className="why__left">
          <div className="section-label reveal">Our Advantage</div>
          <h2 className="section-title reveal">
            Why Thousands<br />Trust <em>ElevateRealty</em>
          </h2>
          <p className="why__desc reveal">
            We don't just sell properties. We build long-term relationships grounded
            in expertise, integrity, and results. Here's what sets us apart.
          </p>
          <div className="why__numbers reveal">
            <div className="why__number">
              <strong>$4.2B</strong>
              <span>In Transactions</span>
            </div>
            <div className="why__number">
              <strong>12K+</strong>
              <span>Happy Clients</span>
            </div>
          </div>
        </div>

        <div className="why__cards">
          {features.map((f, i) => (
            <div
              className={`why-card reveal reveal--delay-${i}`}
              key={f.number}
              style={{ '--accent': `var(--${f.accent})` }}
            >
              <div className="why-card__num">{f.number}</div>
              <div className="why-card__icon">{f.icon}</div>
              <h3 className="why-card__title">{f.title}</h3>
              <p className="why-card__desc">{f.desc}</p>
              <div className="why-card__line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
