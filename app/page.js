'use client';

import { useCallback } from 'react';
import WebGLEffect from '../components/WebGLEffect';

const resume = {
  name: 'Alejandro De La Mora',
  role: 'AI Solutions Architect | Senior Developer',
  contacts: {
    email: 'alex@seshwithfriends.org',
    phone: '+1 437 243 3693',
    linkedin: 'https://www.linkedin.com/in/amorac/',
    website: 'http://www.eloruga.com',
    github: 'https://github.com/Oruga420',
  },
  summary:
    'Senior AI Solutions Architect with a proven track record of shipping scalable GenAI and automation systems to production. Expert in designing event-oriented architectures and unifying front-end (React, Next.js) with powerful back-end AI services (Python, GCP, AWS, Vercel). Passionate about MLOps best practices and driving technological adoption, recently increasing AI usage at Assent from 47% to 97% and saving over $1M in operational costs. Dedicated mentor and technical leader active in the global tech community.',
  expertise: [
    'GenAI & Automation',
    'Event-Oriented Architectures',
    'React & Next.js',
    'Python & TypeScript',
    'RAG & Agentic Workflows',
    'GCP, AWS & Vercel',
    'MLOps & CI/CD',
    'Mentorship & Leadership',
  ],
  experience: [
    {
      company: 'Assent',
      title: 'AI Solutions Architect',
      dates: 'Feb 2025 - Present',
      bullets: [
        'Designed a secure GenAI stack using OpenAI and Anthropic models with live RAG links to compliance databases.',
        'Built agentic workflows and MCP servers that replaced repetitive work, saving 20,000+ hours and $1M+.',
        'Drove AI tool adoption from 47% to 97% by pairing evangelism with hands-on platform optimization across GCP and AWS.',
      ],
    },
    {
      company: 'Sesh | Ai Solutions',
      title: 'AI Solutions Architect',
      dates: 'Nov 2021 - Present',
      bullets: [
        'Shipped 120+ GenAI apps and 90+ chatbots for 30+ clients with polished Next.js front-ends on Vercel.',
        'Mentored a community of 100+ developers and learners with webinars for groups like Latinas in Tech.',
        'Delivered AI-ready web and automation backends that integrate smoothly with CRMs and external APIs.',
      ],
    },
    {
      company: 'Online Business Systems',
      title: 'Salesforce Consultant',
      dates: 'Jun 2024 - Nov 2024',
      bullets: [
        'Configured Agentforce AI assistants and prompts to streamline sales and service workflows.',
        'Built automation strategies for Marketing Cloud with a strong focus on data integrity.',
      ],
    },
    {
      company: 'Globalization Partners',
      title: 'Salesforce Manager',
      dates: 'Nov 2018 - Nov 2023',
      bullets: [
        'Managed a 1,000+ user Salesforce environment and its development lifecycle.',
        'Created “GIA”, an internal chatbot, and early GenAI workflows for Jira.',
        'Led agile development streams and enforced security standards.',
      ],
    },
  ],
  education: [
    {
      degree: 'Ingenieria en Sistemas (Systems Engineering)',
      school: 'Universidad Marista de MAcrida',
      dates: '2004 - 2007',
    },
  ],
};

export default function Home() {
  const handlePdf = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }, []);

  return (
    <main>
      <div className="page">
        <div className="color-scribble" />
        <WebGLEffect />

        <div className="toolbar no-print">
          <button className="button" onClick={handlePdf}>
            Download PDF
          </button>
        </div>

        <div className="top-row">
          <div className="name-block">
            <h1>{resume.name}</h1>
            <div className="role">{resume.role}</div>
            <div className="summary">{resume.summary}</div>
          </div>
          <div className="contact">
            <h3>Contact</h3>
            <p>{resume.contacts.phone}</p>
            <a href={`mailto:${resume.contacts.email}`}>{resume.contacts.email}</a>
            <a href={resume.contacts.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={resume.contacts.website} target="_blank" rel="noreferrer">
              Website
            </a>
            <a href={resume.contacts.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <section className="section">
          <h2>Areas of Expertise</h2>
          <div className="chips">
            {resume.expertise.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Work Experience</h2>
          <div className="experience">
            {resume.experience.map((job) => (
              <div key={`${job.company}-${job.title}`} className="job">
                <div className="job-header">
                  <p className="job-title">
                    {job.title} | {job.company}
                  </p>
                  <span className="job-meta">{job.dates}</span>
                </div>
                <ul>
                  {job.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Education</h2>
          <div className="education">
            {resume.education.map((edu) => (
              <div key={edu.degree} className="edu-card">
                <p className="edu-degree">{edu.degree}</p>
                <p className="edu-meta">{edu.school}</p>
                <p className="edu-meta">{edu.dates}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
