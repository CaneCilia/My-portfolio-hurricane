import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  const contactDetails = [
    {
      icon: <Mail className="contact-info-icon" size={20} />,
      label: "Email Me",
      value: "kanew.gdg@gmail.com",
      link: "mailto:kanew.gdg@gmail.com"
    },
    {
      icon: <Phone className="contact-info-icon" size={20} />,
      label: "Call Me",
      value: "+91 70109 99821",
      link: "tel:+917010999821"
    },
    {
      icon: <MapPin className="contact-info-icon" size={20} />,
      label: "Location",
      value: "Salem, Tamil Nadu, India",
      link: "https://maps.google.com/?q=Salem,TamilNadu,India"
    }
  ];

  const socialLinks = [
    { icon: <Github size={20} />, url: "https://github.com/CaneCilia", name: "GitHub" },
    { icon: <Linkedin size={20} />, url: "https://www.linkedin.com/in/kanishkar42/", name: "LinkedIn" }
  ];

  const handleInputChange = (e) => {
    setStatus('');
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(formData.email.trim())) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setStatus('');
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website: e.currentTarget.elements.website.value }),
        signal: controller.signal,
      });
      if (!response.ok || (await response.json()).sent !== true) {
        throw new Error('Message not confirmed');
      }
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('failed');
    } finally {
      clearTimeout(timeout);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="glow-orb glow-orb-blue" style={{ left: '5%', bottom: '5%' }} />

      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Have an opportunity or want to build something together? Send me a message.
        </p>
      </div>

      <div className="contact-container">
        {/* Left: Contact Info */}
        <div className="contact-info-panel animate-slide-up">
          <h3>Reach Out Directly</h3>
          <p className="contact-panel-desc">
            Feel free to contact me via email, phone, or LinkedIn. I am always excited to discuss software architectures and automation tasks.
          </p>

          <div className="info-cards-list">
            {contactDetails.map((detail, idx) => (
              <a 
                key={idx} 
                href={detail.link} 
                target={detail.link.startsWith('http') ? '_blank' : '_self'} 
                rel="noopener noreferrer" 
                className="info-card-item glass"
              >
                <div className="icon-wrapper">{detail.icon}</div>
                <div className="info-text">
                  <span className="info-label">{detail.label}</span>
                  <span className="info-value">{detail.value}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="contact-social-channels">
            <h4>Social Networks</h4>
            <div className="social-row">
              {socialLinks.map((soc, idx) => (
                <a 
                  key={idx} 
                  href={soc.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn glass"
                  title={soc.name}
                >
                  {soc.icon}
                  <span>{soc.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="contact-form-panel glass card animate-slide-up" style={{ animationDelay: '150ms' }}>
          <h3>Send a Message</h3>
          
          {status === 'sent' && (
            <div role="status" className="success-banner animate-fade-in">
              <CheckCircle2 size={20} className="text-green" />
              <div>
                <p>Thanks! Your message was accepted for delivery.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <input hidden name="website" autoComplete="off" tabIndex={-1} />
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? 'error' : ''}
                  placeholder="Your name"
                  maxLength={100}
                  disabled={isSubmitting}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="name@example.com"
                  maxLength={254}
                  disabled={isSubmitting}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                maxLength={160}
                value={formData.subject}
                onChange={handleInputChange}
                className={errors.subject ? 'error' : ''}
                placeholder="Collaboration Opportunity"
                disabled={isSubmitting}
              />
              {errors.subject && <span className="error-message">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message Body</label>
              <textarea
                id="message"
                name="message"
                maxLength={5000}
                value={formData.message}
                onChange={handleInputChange}
                className={errors.message ? 'error' : ''}
                placeholder="Hi Kanishkar, I would like to talk about..."
                rows="6"
                disabled={isSubmitting}
              ></textarea>
              {errors.message && <span className="error-message">{errors.message}</span>}
            </div>

            {status === 'failed' && (
              <p role="alert">
                I couldn't confirm your message was sent. Try again or email{' '}
                <a href="mailto:kanew.gdg@gmail.com">kanew.gdg@gmail.com</a> directly.
              </p>
            )}
            <button
              type="submit" 
              className="glow-btn glow-btn-primary submit-btn" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="spinner" /> Sending...
                </>
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
