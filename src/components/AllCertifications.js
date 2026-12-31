import React from 'react';
import { ArrowLeft, ExternalLink, Calendar } from 'lucide-react';
import './AllCertifications.css';

const AllCertifications = ({ onBack }) => {
  const certifications = [
    {
      name: "Oracle Cloud Infrastructure AI Foundations Associate",
      org: "Oracle",
      date: "Oct 2025",
      link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=22DA43035FA2AE7624A5EF1409D2013197456CC0DFD5E9AB35E3F901C9FA935A",
      accent: "linear-gradient(135deg, #F80000, #C74634)",
      logo: "/icons/certifications/oracle.svg"
    },
    {
      name: "Machine Learning Operations (MLOps) for Generative AI",
      org: "Google",
      date: "Jul 2025",
      credential: "17053654",
      link: "https://www.skills.google/public_profiles/bd07bebe-1115-41b4-b520-f446415e626d/badges/17053654?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
      accent: "linear-gradient(135deg, #4285F4, #34A853)",
      logo: "/icons/certifications/google-cloud.svg"
    },
    {
      name: "Use Machine Learning APIs on Google Cloud",
      org: "Google",
      date: "Jun 2025",
      credential: "16383153",
      link: "https://www.skills.google/public_profiles/bd07bebe-1115-41b4-b520-f446415e626d/badges/16383153?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
      accent: "linear-gradient(135deg, #4285F4, #34A853)",
      logo: "/icons/certifications/google-cloud.svg"
    },
    {
      name: "Principles of Generative AI",
      org: "Infosys Springboard",
      date: "Jun 2025",
      link: "https://drive.google.com/file/d/1tYfz1_ruWPNMB-4Ffl-ESDLJY_iFH2EI/view",
      accent: "linear-gradient(135deg, #007CC3, #00AEEF)",
      logo: "/icons/certifications/infosys.svg"
    },
    {
      name: "MongoDB Basics for Students",
      org: "MongoDB",
      date: "Jun 2025",
      link: "https://www.credly.com/badges/c1fc9ffc-3be3-4c70-8dde-ec85a1b259a0/public_url",
      accent: "linear-gradient(135deg, #13AA52, #0B6B3A)",
      logo: "/icons/certifications/mongodb.svg"
    },
    {
      name: "AWS APAC - Solutions Architecture Job Simulation",
      org: "Forage",
      date: "Jun 2025",
      credential: "rtDTog3QbhLwrnKsy",
      link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_4EG3LTERX2GP76nWy_1749014547148_completion_certificate.pdf",
      accent: "linear-gradient(135deg, #FF9900, #232F3E)",
      logo: "/icons/certifications/forage.png"
    },
    {
      name: "Networking Basics",
      org: "Cisco",
      date: "Feb 2025",
      link: "https://www.credly.com/badges/9fad03fb-60e0-40a9-accc-7f75a6bd4eb5",
      accent: "linear-gradient(135deg, #049FD9, #0A5E92)",
      logo: "/icons/certifications/cisco.svg"
    },
    {
      name: "Data Analytics Essentials",
      org: "Cisco",
      date: "Feb 2025",
      link: "https://www.credly.com/badges/d123fc03-c18f-4d85-9440-373d74b310c2",
      accent: "linear-gradient(135deg, #049FD9, #0A5E92)",
      logo: "/icons/certifications/cisco.svg"
    },
    {
      name: "Git Training - Version Controller",
      org: "Simplilearn",
      date: "Mar 2025",
      link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiI3NTgiLCJjZXJ0aWZpY2F0ZV91cmwiOiJodHRwczpcL1wvY2VydGlmaWNhdGVzLnNpbXBsaWNkbi5uZXRcL3NoYXJlXC84MDA2NzkyXzgzNTM2MjUxNzQxMjgyMTg2OTE5LnBuZyIsInVzZXJuYW1lIjoiS2FuaXNoa2FyIFJhdmljaGFuZHJhbiJ9&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F2823%2FGIT%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1611641402373484845&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FV97RMcyp1K8wvD0qyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDAHw6k%2BNBAAAA",
      accent: "linear-gradient(135deg, #F1502F, #24292F)",
      logo: "/icons/certifications/simplilearn.svg"
    },
    {
      name: "UiPath Automation Explorer Training",
      org: "UiPath",
      date: "Oct 2024",
      credential: "118199495",
      link: "https://credentials.uipath.com/f2e0b774-b7f6-4d34-96fb-90ca4736a2b7",
      accent: "linear-gradient(135deg, #FA4616, #121212)",
      logo: "/icons/certifications/uipath.svg"
    }
  ];

  return (
    <section className="all-certs-section">
      <div className="all-certs-container">
        {/* Back Button */}
        <button className="certs-back-btn glass" onClick={onBack}>
          <ArrowLeft size={16} /> Back to Portfolio
        </button>

        <div className="all-certs-header">
          <h2 className="all-certs-title">Certifications & Professional Credentials</h2>
          <p className="all-certs-subtitle">
            A comprehensive list of verified credentials, courses, and technical assessments from official providers.
          </p>
        </div>

        <div className="all-certs-grid">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="all-cert-card glass card animate-slide-up"
              style={{ animationDelay: `${(idx % 6) * 50}ms` }}
            >
              <div className="all-cert-provider-row">
                <div className="all-cert-logo-wrapper">
                  <img
                    src={`${process.env.PUBLIC_URL}${cert.logo}`}
                    alt={`${cert.org} logo`}
                    className="provider-logo-img"
                  />
                </div>
                <div className="all-cert-provider-info">
                  <span className="provider-name">{cert.org}</span>
                </div>
              </div>

              <div className="all-cert-body">
                <h4>{cert.name}</h4>
                <div className="all-cert-meta">
                  <span className="all-cert-date">
                    <Calendar size={12} /> Issued: {cert.date}
                  </span>
                  {cert.credential && (
                    <span className="all-cert-id">
                      ID: {cert.credential}
                    </span>
                  )}
                </div>
              </div>

              <div className="all-cert-actions">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="all-cert-verify-link glass"
                >
                  Verify Credential <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllCertifications;
