import SmoothScroll from '../components/SmoothScroll';
import Loader from '../components/Loader';
import Cursor from '../components/Cursor';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import About from '../components/About';
import Route from '../components/Route';
import Tickets from '../components/Tickets';
import Board from '../components/Board';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import MusicPlayer from '../components/MusicPlayer';
import MotionGate from '../components/MotionGate';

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
        <Route />
        <Tickets />
        <Board />
        <Projects />
        <Contact />
      </main>
      <MusicPlayer />
      <MotionGate />
    </>
  );
}
