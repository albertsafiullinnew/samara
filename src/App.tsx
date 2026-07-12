import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Process from './components/Process';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import MobileCTA from './components/MobileCTA';

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Pricing />
        <Process />
        <Reviews />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
