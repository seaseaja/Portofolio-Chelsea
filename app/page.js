import Nav from '../components/Nav';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Languages from '../components/Languages';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Languages />
      <Footer />
    </main>
  );
}
