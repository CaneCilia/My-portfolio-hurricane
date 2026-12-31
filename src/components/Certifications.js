import React from 'react';
import { ExternalLink, Calendar } from 'lucide-react';
import './Certifications.css';

const Certifications = ({ onViewAll }) => {
  const certifications = [
    {
      name: "Oracle Cloud Infrastructure AI Foundations Associate",
      org: "Oracle",
      date: "Oct 2025",
      link: "#",
      accent: "linear-gradient(135deg, #F80000, #C74634)",
      logo: "/icons/certifications/oracle.svg"
    },
    {
      name: "Machine Learning Operations (MLOps) for Generative AI",
      org: "Google",
      date: "Jul 2025",
      credential: "17053654",
      link: "#",
      accent: "linear-gradient(135deg, #4285F4, #34A853)",
      logo: "/icons/certifications/google-cloud.svg"
    },
    {
      name: "Use Machine Learning APIs on Google Cloud",
      org: "Google",
      date: "Jun 2025",
      credential: "16383153",
      link: "#",
      accent: "linear-gradient(135deg, #4285F4, #34A853)",
      logo: "/icons/certifications/google-cloud.svg"
    }
  ];

  return (
    <section id="certifications" className="certs-section">
      <h3 className="sub-section-title">Certifications & Credentials</h3>

      <p className="certs-subtitle-text">
        Verified competency in cloud engineering, AI models, and scalable databases.
      </p>

      <div className="certs-grid">
        {certifications.map((cert, idx) => (
          <div
            key={idx}
            className="cert-card glass card animate-slide-up"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="cert-provider-row">
              <div className="cert-logo-wrapper">
                <img
                  src={`${process.env.PUBLIC_URL}${cert.logo}`}
                  alt={`${cert.org} logo`}
                  className="provider-logo-img"
                />
              </div>
              <div className="cert-provider-info">
                <span className="provider-name">{cert.org}</span>
              </div>
            </div>

            <div className="cert-body">
              <h4>{cert.name}</h4>
              <div className="cert-meta">
                <span className="cert-date">
                  <Calendar size={12} /> Issued: {cert.date}
                </span>
                {cert.credential && (
                  <span className="cert-id">
                    ID: {cert.credential}
                  </span>
                )}
              </div>
            </div>

            <div className="cert-actions">
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-verify-link glass"
              >
                Verify Credential <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Actions Button */}
      <div className="certs-show-more-box">
        <button
          className="certs-show-more-btn"
          onClick={onViewAll}
        >
          Show More Certifications
        </button>
      </div>
    </section>
  );
};

export default Certifications;
