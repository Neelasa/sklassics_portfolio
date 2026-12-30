import SmoothScrollProvider from './providers/SmoothScrollProvider';
import AuroraBackground from './components/layout/AuroraBackground';
import CustomCursor from './components/layout/CustomCursor';
import ScrollProgress from './components/layout/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/hero/Hero';
import AppShowcase from './components/showcase/AppShowcase';
import AppsGrid from './components/grid/AppsGrid';
import About from './components/about/About';
import Contact from './components/contact/Contact';

/**
 * Page shell: global chrome + sections. Each section is a self-contained
 * component; app content is sourced from src/data/apps.js.
 */
export default function App() {
  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <CustomCursor />
      <AuroraBackground />
      <Navbar />

      <main id="top" className="relative">
        <Hero />

        <About />
        <AppShowcase />
        <AppsGrid />
        <Contact />
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
