import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProposition from './components/ValueProposition';
import ProductEcosystem from './components/ProductEcosystem';
import LiveDashboard from './components/LiveDashboard';
import HowItWorks from './components/HowItWorks';
import Industries from './components/Industries';
import Metrics from './components/Metrics';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#030712] text-white">
      <Navbar />
      <Hero />
      <ValueProposition />
      <ProductEcosystem />
      <LiveDashboard />
      <HowItWorks />
      <Industries />
      <Metrics />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}
