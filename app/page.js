import SmoothScroll from '../components/SmoothScroll';
import Loader from '../components/Loader';
import Cursor from '../components/Cursor';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Board from '../components/Board';
import Certifications from '../components/Certifications';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import MusicPlayer from '../components/MusicPlayer';

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Board />
        <Certifications />
        <Projects />
        <Contact />
      </main>
      <MusicPlayer />
    </>
  );
}
