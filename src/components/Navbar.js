import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal as TerminalIcon } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'internships', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'publications', label: 'Research' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ onTerminalToggle, currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (currentPage === 'more-projects') {
      setActiveSection('projects');
      return;
    }
    if (currentPage === 'contact') {
      setActiveSection('contact');
      return;
    }
    if (currentPage === 'certifications') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Explicitly highlight Home when near the top of the page
      if (window.scrollY < 50) {
        setActiveSection('home');
        return;
      }

      // Section tracking for active highlights
      const scrollPosition = window.scrollY + 120;
      setActiveSection('');
      for (const item of navItems) {
        if (item.id === 'contact') continue;
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    // Call handleScroll with a slight delay to allow React to mount DOM elements after page switches
    const timer = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [currentPage]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (id === 'contact') {
      window.location.hash = '#contact';
      setCurrentPage('contact');
      window.scrollTo(0, 0);
      setActiveSection('contact');
    } else {
      window.location.hash = `#${id}`;
      setCurrentPage('portfolio');
      setActiveSection(id);
      
      // Scroll to the element after state updates and DOM renders
      setTimeout(() => {
        if (id === 'home') {
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
          return;
        }
        const element = document.getElementById(id);
        if (element) {
          const offset = 80; // height of fixed navbar
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={(e) => handleNavClick(e, 'home')}>
          <span>&gt;_</span>
        </a>

        {/* Desktop Menu */}
        <ul className="nav-menu">
          {navItems.map((item) => (
            <li key={item.id} className="nav-item">
              <a
                href={`#${item.id}`}
                className={`nav-links ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {/* data-label reserves the bold width so weight shifts don't reflow the bar */}
                <span className="nav-label" data-label={item.label}>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button 
            className="terminal-btn glass"
            onClick={onTerminalToggle}
            title="Open Interactive Terminal"
            aria-label="Open Terminal"
          >
            <TerminalIcon size={18} />
            <span className="terminal-btn-text">Terminal</span>
          </button>

          <button 
            className="menu-toggle" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-nav ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-menu">
          {navItems.map((item) => (
            <li key={item.id} className="mobile-item">
              <a
                href={`#${item.id}`}
                className={`mobile-links ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="mobile-item">
            <button 
              className="mobile-terminal-trigger"
              onClick={() => {
                setIsOpen(false);
                onTerminalToggle();
              }}
            >
              <TerminalIcon size={18} /> Open CLI Terminal
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
