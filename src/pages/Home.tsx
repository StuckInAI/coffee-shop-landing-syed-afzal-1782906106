import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import MenuPreview from '@/components/MenuPreview';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Location from '@/components/Location';
import Footer from '@/components/Footer';

function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <MenuPreview />
        <About />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
