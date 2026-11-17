'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import DecorativeBurst from './DecorativeBurst';

const statement = 'I am an Informatics student with a strong interest in Web Development and UI/UX Design. I enjoy transforming ideas into responsive, user-friendly, and functional websites that provide meaningful user experiences.';
const hobbies = ['Playing games', 'Editing', 'Keeping up with trends'];

export default function About() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.from('.about .label, .about .statement', { y: 24, opacity: 0, stagger: .12, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 82%' } });
    gsap.from('.activity-card', { y: 16, opacity: 0, stagger: .12, duration: .55, ease: 'power3.out', scrollTrigger: { trigger: '.about-activities', start: 'top 88%' } });
  }, { scope: root });

  return <section ref={root} id="about" className="about">
    <DecorativeBurst className="about-burst" />
    <span className="about-spark spark-a" aria-hidden="true">✦</span>
    <span className="about-spark spark-b" aria-hidden="true">✧</span>
    <span className="about-virgo" aria-label="Virgo">♍</span>
    <p className="label">A little about me</p>
    <p className="statement">{statement}</p>
    <div className="about-activities" aria-label="Music and activities">
      <a className="activity-card music-card" href="https://open.spotify.com/user/31qtbjiquk4jedljkewl42elhwme?si=c413b5c683af4dd6" target="_blank" rel="noopener noreferrer">
        <span className="activity-icon" aria-hidden="true">♫</span>
        <span className="activity-copy"><small>ON REPEAT</small><strong>My Spotify</strong><span>Open my playlists ↗</span></span>
      </a>
      <article className="activity-card hobby-card" tabIndex={0}>
        <span className="activity-icon" aria-hidden="true">✳</span>
        <div className="activity-copy"><small>OFF SCREEN</small><strong>Things I enjoy</strong><ul>{hobbies.map((hobby) => <li key={hobby}>{hobby}</li>)}</ul></div>
      </article>
    </div>
  </section>;
}
