'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import DecorativeBurst from './DecorativeBurst';

const projects = [
  { name: 'Lumora', kind: 'Full-stack web app · Live', role: 'Tarot, Destiny Matrix & chat analysis with payments', tags: ['FastAPI', 'PostgreSQL', 'Midtrans'], url: 'https://github.com/seaseaja/lumora', demo: 'https://lumora-mu-ruddy.vercel.app' },
  { name: 'Dengar Rakyat', kind: 'Citizen complaint platform', role: 'Role-based dashboards, security-audited', tags: ['Next.js', 'TypeScript', 'MySQL'], url: 'https://github.com/seaseaja/dengar-rakyat' },
  { name: 'INVEST AI INCUBATION', kind: 'AI investment platform', role: 'Project Manager · UI/UX Designer', tags: ['Data analytics', 'UI/UX'], url: 'https://www.linkedin.com/posts/chelsea-arlyn-575151303_invest-ai-dashboard-incubation-activity-7479903020013486080-wbsF' },
  { name: 'KarirPath', kind: 'Career & mentorship platform', tags: ['TypeScript', 'Next.js', 'Prisma'], url: 'https://github.com/seaseaja/Karrir-Path' },
  { name: 'Langflow · IBM SkillsBuild', kind: 'Final project', tags: ['Langflow', 'IBM SkillsBuild'], url: 'https://www.linkedin.com/feed/update/urn:li:activity:7511334340128219137/' },
  { name: 'IkanKu App', kind: 'Mobile app · Research', tags: ['Kotlin', 'Jetpack Compose'], url: 'https://github.com/seaseaja/Ikanku' },
  { name: 'Commuter Link Nusantara', kind: 'Lost & found for commuters', tags: ['PHP', 'MySQL'], url: 'https://github.com/seaseaja/Project-Website-Commuter-Link-Nusantara' },
  { name: 'Hotel Website', kind: 'Hotel booking system', tags: ['PHP', 'MySQL'], url: 'https://github.com/seaseaja/Project-Website-Perhotelan' },
  { name: 'Online Store', kind: 'E-commerce', tags: ['PHP', 'MySQL'], url: 'https://github.com/seaseaja/Project-Website-Toko-Online' },
  { name: 'Inventory', kind: 'Inventory management', tags: ['FastAPI', 'Python'], url: 'https://github.com/seaseaja/inventori' },
  { name: 'Expense Visualizer', kind: 'Coding Camp project', tags: ['JavaScript', 'Chart.js'], url: 'https://github.com/seaseaja/CodingCamp-13April26-ChelseaArlyn' },
  { name: 'Klinik Anak App', kind: 'Mobile app', tags: ['Kotlin', 'Jetpack Compose'] },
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
      <span className="no">{String(i + 1).padStart(2, '0')}</span>
      <div><h3>{project.name}</h3><p>{project.kind}{project.role && <> · {project.role}</>}</p></div>
      <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      {(project.url || project.demo) && <div className="links">
        {project.demo && <a className="go" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
        {project.url && <a className="go" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name}`}>{project.url.includes('github.com') ? 'Source code ↗' : 'View project ↗'}</a>}
      </div>}
    </article>)}</div>
  </section>;
}
