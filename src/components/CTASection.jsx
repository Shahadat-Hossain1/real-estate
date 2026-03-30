import { useEffect, useRef } from 'react';

export default function CTASection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('revealed')),
      { threshold: 0.2 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="cta-section" id="contact" ref={sectionRef}>
      <div className="cta-section__bg" />
      <div className="cta-section__content">
        <div className="section-label reveal" style={{ color: 'rgba(255,255,255,0.7)' }}>
          Start Today
        </div>
        <h2 className="cta-section__title reveal">
          Your Perfect Home<br /><em>Awaits. Let's Find It.</em>
        </h2>
        <p className="cta-section__sub reveal">
          Join 12,000+ clients who discovered their dream property with ElevateRealty.
          Schedule a free consultation and take the first step.
        </p>
        <div className="cta-section__actions reveal">
          <a href="#" className="btn btn--white">
            Book a Free Consultation
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="tel:+18005551234" className="cta-section__phone">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.54a16 16 0 0 0 6.22 6.22l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            +1 (800) 555-1234
          </a>
        </div>
      </div>

      <div className="cta-section__grid-deco" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="grid-cell" />
        ))}
      </div>
    </section>
  );
}
