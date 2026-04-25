import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/ServiceCard";
import About from "../components/About";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonial";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
