'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import DecorativeBurst from './DecorativeBurst';

const projects = [
  { name: 'INVEST AI INCUBATION', kind: 'AI investment platform', role: 'Project Manager · UI/UX Designer', tags: ['Data analytics', 'UI/UX'], url: 'https://www.linkedin.com/posts/chelsea-arlyn-575151303_invest-ai-dashboard-incubation-activity-7479903020013486080-wbsF' },
  { name: 'Langflow · IBM SkillsBuild', kind: 'Final project', tags: ['Langflow', 'IBM SkillsBuild'], url: 'https://www.linkedin.com/feed/update/urn:li:activity:7511334340128219137/' },
  { name: 'KarirPath', kind: 'Project', tags: ['TypeScript', 'Next.js'], url: 'https://github.com/seaseaja/Karrir-Path' },
  { name: 'Commuter Link Nusantara', kind: 'Project', tags: ['PHP', 'Web'], url: 'https://github.com/seaseaja/Project-Website-Commuter-Link-Nusantara' },
  { name: 'Klinik Anak App', kind: 'Mobile app', tags: ['Kotlin', 'Jetpack Compose'] },
  { name: 'IkanKu App', kind: 'Project · Research', tags: ['App', 'Research'] },
  { name: 'Coding Camp', kind: 'Project', tags: ['JavaScript'], url: 'https://github.com/seaseaja/CodingCamp-13April26-ChelseaArlyn' },
  { name: 'Hotel Website', kind: 'Project', tags: ['PHP', 'Web'], url: 'https://github.com/seaseaja/Project-Website-Perhotelan' },
  { name: 'Online Store', kind: 'Project', tags: ['PHP', 'E-commerce'], url: 'https://github.com/seaseaja/Project-Website-Toko-Online' },
  { name: 'Inventory', kind: 'Project', tags: ['CSS', 'UI'], url: 'https://github.com/seaseaja/inventori' },
];

export default function Projects() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.from('.projects .label, .projects-title', { y: 26, opacity: 0, stagger: .1, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 80%' } });
    gsap.from('.pcard', { y: 40, rotateX: 6, opacity: 0, stagger: .085, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.project-grid', start: 'top 84%' } });
  }, { scope: root });
  return <section ref={root} id="projects" className="projects">
    <DecorativeBurst className="project-burst project-burst-one" />
    <DecorativeBurst className="project-burst project-burst-two" />
    <p className="label">Selected work</p>
    <h2 className="projects-title">Projects <span>& experiments.</span></h2>
    <div className="project-grid">{projects.map((project, i) => <article key={project.name} className="pcard" data-hover>
      <span className="no">0{i + 1}</span>
      <div><h3>{project.name}</h3><p>{project.kind}{project.role && <> · {project.role}</>}</p></div>
      <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      {project.url && <a className="go" href={project.url} target="_blank" rel="noopener noreferrer">View project ↗</a>}
    </article>)}</div>
  </section>;
}
