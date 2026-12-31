import React from 'react';
import { Mail, ArrowRight, Download } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section centered-hero">
      <div className="hero-text-content centered">

        <h1 className="hero-name">Kanishkar R</h1>
        <h2 className="hero-title stagger-in-3">Software Developer & AI Engineer</h2>

        <p className="hero-intro stagger-in-4">
          I’m a developer based in Salem, Tamil Nadu. I build AI assistants and mobile apps, from a flight research prototype to an expense tracker that works offline.
        </p>

        <div className="hero-actions stagger-in-5">
          <a href="#projects" className="hero-btn-primary">
            Explore my work <ArrowRight size={16} />
          </a>
          <a 
            href={process.env.PUBLIC_URL + "/Kanishkar_R Resume.pdf"} 
            download="Kanishkar_R_Resume.pdf" 
            className="hero-btn-secondary"
          >
            Download Resume <Download size={16} />
          </a>
        </div>

        <div className="hero-socials stagger-in-6">
          <a href="https://github.com/CaneCilia" target="_blank" rel="noopener noreferrer" className="social-pill" aria-label="GitHub">
            <Github size={16} /> <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/kanishkar42/" target="_blank" rel="noopener noreferrer" className="social-pill" aria-label="LinkedIn">
            <Linkedin size={16} /> <span>LinkedIn</span>
          </a>
          <a href="#contact" className="social-pill">Get In Touch</a>
          <a href="mailto:kanew.gdg@gmail.com" className="social-pill" aria-label="Email">
            <Mail size={16} /> <span>Email</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
