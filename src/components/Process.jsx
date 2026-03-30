import { useEffect, useRef } from 'react';

const steps = [
  {
    num: '01',
    title: 'Search & Discover',
    desc: 'Browse thousands of verified listings, apply smart filters, and save your favorites. Our AI matches you with properties that fit your lifestyle perfectly.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Schedule a Visit',
    desc: 'Book private tours at your convenience — in person or via virtual walkthrough. A dedicated agent will guide you through every detail.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Close the Deal',
    desc: 'Our legal and financial team navigates paperwork, negotiations, and inspections. We make the closing process seamless and stress-free.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Move In',
    desc: 'Keys in hand, welcome home. We handle final inspections, utility transfers, and offer post-move support so you settle in with total peace of mind.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
];

export default function Process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('revealed')),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="process" id="process" ref={sectionRef}>
      <div className="process__header">
        <div className="section-label reveal">How It Works</div>
        <h2 className="section-title reveal">
          Your Journey to<br /><em>Home Ownership</em>
        </h2>
        <p className="process__sub reveal">
          Four simple steps. One transformative experience.
        </p>
      </div>

      <div className="process__track">
        <div className="process__line" aria-hidden="true" />
        {steps.map((step, i) => (
          <div
            className={`process-step reveal reveal--delay-${i % 3}`}
            key={step.num}
            style={{ '--step-index': i }}
          >
            <div className="process-step__circle">
              <div className="process-step__icon">{step.icon}</div>
              <div className="process-step__num">{step.num}</div>
            </div>
            <div className="process-step__card">
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
