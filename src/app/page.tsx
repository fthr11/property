import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import PropertyGrid from "../components/PropertyGrid";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <PropertyGrid />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
