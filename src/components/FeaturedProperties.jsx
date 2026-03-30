import { useEffect, useRef } from 'react';

const properties = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
    price: '$2,850,000',
    name: 'Horizon Villa',
    location: 'Beverly Hills, CA',
    beds: 5, baths: 4, area: '4,800',
    tag: 'New Listing',
    tagColor: 'gold',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
    price: '$1,495,000',
    name: 'The Glass House',
    location: 'Miami Beach, FL',
    beds: 3, baths: 3, area: '2,950',
    tag: 'Hot Deal',
    tagColor: 'red',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
    price: '$980,000',
    name: 'Urban Loft 32',
    location: 'Brooklyn, NY',
    beds: 2, baths: 2, area: '1,650',
    tag: 'Trending',
    tagColor: 'blue',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80',
    price: '$3,200,000',
    name: 'Cliffside Estate',
    location: 'Malibu, CA',
    beds: 6, baths: 5, area: '6,200',
    tag: 'Exclusive',
    tagColor: 'gold',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
    price: '$750,000',
    name: 'Park View Residency',
    location: 'Chicago, IL',
    beds: 3, baths: 2, area: '2,100',
    tag: 'New Listing',
    tagColor: 'gold',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&q=80',
    price: '$5,100,000',
    name: 'Azure Penthouse',
    location: 'Monaco, France',
    beds: 4, baths: 4, area: '5,000',
    tag: 'Ultra Luxury',
    tagColor: 'purple',
  },
];

function PropertyCard({ property, index }) {
  return (
    <article
      className={`prop-card reveal reveal--delay-${index % 3}`}
      style={{ '--card-index': index }}
    >
      <div className="prop-card__media">
        <img src={property.image} alt={property.name} loading="lazy" />
        <span className={`prop-card__tag prop-card__tag--${property.tagColor}`}>
          {property.tag}
        </span>
        <button className="prop-card__save" aria-label="Save property">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <div className="prop-card__overlay">
          <a href="#properties" className="prop-card__view">View Details</a>
        </div>
      </div>
      <div className="prop-card__body">
        <div className="prop-card__price-row">
          <span className="prop-card__price">{property.price}</span>
          <span className="prop-card__type">For Sale</span>
        </div>
        <h3 className="prop-card__name">{property.name}</h3>
        <p className="prop-card__loc">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          {property.location}
        </p>
        <div className="prop-card__specs">
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            {property.beds} Beds
          </span>
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12h16M4 18h16M4 6h16"/></svg>
            {property.baths} Baths
          </span>
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
            {property.area} ft²
          </span>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProperties() {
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
    <section className="featured" id="properties" ref={sectionRef}>
      <div className="featured__header">
        <div className="section-label reveal">Featured Listings</div>
        <h2 className="section-title reveal">
          Properties That<br /><em>Redefine Living</em>
        </h2>
        <a href="#" className="featured__viewall reveal">
          View All Properties
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>

      <div className="featured__grid">
        {properties.map((p, i) => (
          <PropertyCard key={p.id} property={p} index={i} />
        ))}
      </div>
    </section>
  );
}
