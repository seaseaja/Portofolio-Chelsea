'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import DecorativeBurst from './DecorativeBurst';

const groups = [
  { title: 'Web', items: ['Next.js 14', 'React.js', 'PHP', 'Express.js · Node.js', 'FastAPI', 'Python', 'TypeScript', 'HTML', 'CSS'] },
  { title: 'Mobile', items: ['Kotlin', 'Jetpack Compose'] },
  { title: 'Database & backend', items: ['Supabase', 'PostgreSQL', 'Prisma ORM', 'MariaDB', 'XAMPP'] },
];

export default function Languages() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.from('.languages .label, .languages > h2', { y: 24, opacity: 0, stagger: .1, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 80%' } });
    gsap.from('.skill-group', { opacity: 0, stagger: .08, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: '.language-grid', start: 'top 85%' } });
    gsap.from('.skill-group li', { y: 10, opacity: 0, stagger: .025, duration: .35, ease: 'power2.out', scrollTrigger: { trigger: '.language-grid', start: 'top 80%' } });
  }, { scope: root });
  return <section ref={root} id="language" className="languages">
    <DecorativeBurst className="language-burst language-burst-one" />
    <DecorativeBurst className="language-burst language-burst-two" />
    <p className="label">What I work with</p>
    <h2>Languages <span>& tools.</span></h2>
    <div className="language-grid">
      {groups.map((group) => <article className="skill-group" key={group.title}>
        <h3>{group.title}</h3>
        <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>)}
    </div>
  </section>;
}
