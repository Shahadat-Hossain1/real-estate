import Hero from './components/Hero';
import FeaturedProperties from './components/FeaturedProperties';
import WhyChooseUs from './components/WhyChooseUs';
import PropertyCategories from './components/PropertyCategories';
import AboutUs from './components/AboutUs';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import './styles.css';

export default function App() {
  return (
    <div className="app">
      <Hero />
      <FeaturedProperties />
      <WhyChooseUs />
      <PropertyCategories />
      <AboutUs />
      <Process />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}
