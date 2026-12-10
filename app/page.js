import SmoothScroll from '../components/SmoothScroll';
import Loader from '../components/Loader';
import Cursor from '../components/Cursor';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import About from '../components/About';
import Trail from '../components/Trail';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Summit from '../components/Summit';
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
        <Trail />
        <Projects />
        <Skills />
        <Summit />
      </main>
      <MusicPlayer />
    </>
  );
}
