import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const heroRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      {/* Parallax Background */}
      <div
        className="hero__bg"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      />
      <div className="hero__overlay" />

      {/* Nav */}
      <nav className="hero__nav">
        <div className="hero__logo">
          <span className="logo__mark">E</span>
          <span className="logo__text">Elevate<em>Realty</em></span>
        </div>
        <ul className="hero__nav-links">
          <li><a href="#properties">Properties</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#process">Process</a></li>
          <li><a href="#contact" className="nav-cta">Get in Touch</a></li>
        </ul>
        <button className="hamburger" aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* Hero Content */}
      <div className="hero__content">
        <div className="hero__left">
          <div className="hero__badge reveal">
            <span className="badge-dot" />
            Premium Properties · Est. 2008
          </div>
          <h1 className="hero__headline reveal">
            <span className="headline__line">Find Your</span>
            <span className="headline__line headline__accent">Dream</span>
            <span className="headline__line">Property.</span>
          </h1>
          <p className="hero__sub reveal">
            We curate the world's most exceptional homes — from sun-drenched coastal villas
            to sleek urban penthouses. Your next chapter starts here.
          </p>
          <div className="hero__actions reveal">
            <a href="#properties" className="btn btn--primary">
              Browse Properties
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="#contact" className="btn btn--ghost">Contact an Agent</a>
          </div>

          {/* Stats Row */}
          <div className="hero__stats reveal">
            {[
              { val: '2,400+', label: 'Properties Listed' },
              { val: '18 yrs', label: 'Market Experience' },
              { val: '98%', label: 'Client Satisfaction' },
            ].map((s) => (
              <div className="hero__stat" key={s.label}>
                <strong>{s.val}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Card */}
        <div className="hero__float-card reveal">
          <div className="float-card__img">
            <img
              src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&q=80"
              alt="Featured property"
            />
            <span className="float-card__badge">Featured</span>
          </div>
          <div className="float-card__body">
            <p className="float-card__price">$4,250,000</p>
            <h3 className="float-card__title">Skyline Penthouse</h3>
            <p className="float-card__loc">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Manhattan, New York
            </p>
            <div className="float-card__meta">
              <span>4 Beds</span>
              <span>3 Baths</span>
              <span>3,200 ft²</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="hero__search reveal">
        <div className="search__tab active">Buy</div>
        <div className="search__tab">Rent</div>
        <div className="search__tab">Invest</div>
        <div className="search__fields">
          <div className="search__field">
            <label>Location</label>
            <input type="text" placeholder="City, neighborhood, ZIP..." />
          </div>
          <div className="search__divider" />
          <div className="search__field">
            <label>Price Range</label>
            <select>
              <option>Any Price</option>
              <option>$500K – $1M</option>
              <option>$1M – $3M</option>
              <option>$3M+</option>
            </select>
          </div>
          <div className="search__divider" />
          <div className="search__field">
            <label>Property Type</label>
            <select>
              <option>All Types</option>
              <option>Villa</option>
              <option>Apartment</option>
              <option>Penthouse</option>
              <option>Commercial</option>
            </select>
          </div>
          <button className="search__btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            Search
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll">
        <span>Scroll to explore</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
