import React from 'react';
import { TrendingUp, Shield, CheckCircle2, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const CreditRepair = () => {
  const services = [
    {
      title: 'Credit Report Analysis',
      description: 'Comprehensive review of your credit reports from all three major bureaus to identify errors, inaccuracies, and areas for improvement.',
    },
    {
      title: 'Dispute Management',
      description: 'Professional handling of disputes with credit bureaus to remove inaccurate or outdated negative items from your credit report.',
    },
    {
      title: 'Debt Strategy Planning',
      description: 'Customized strategies to manage existing debt, negotiate with creditors, and improve your overall financial position.',
    },
    {
      title: 'Credit Building Guidance',
      description: 'Expert advice on building positive credit history through responsible credit usage and financial management practices.',
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Improved Credit Score',
      description: 'Average score increase of 50-100 points within 6-12 months for clients who follow our program.',
    },
    {
      icon: Shield,
      title: 'Protected Financial Future',
      description: 'Better credit opens doors to lower interest rates, better loan terms, and increased financial opportunities.',
    },
    {
      icon: Clock,
      title: 'Time-Efficient Process',
      description: 'We handle the complex, time-consuming work of credit repair so you can focus on other priorities.',
    },
  ];

  const process = [
    'Free credit consultation and report analysis',
    'Develop personalized credit improvement strategy',
    'File disputes and negotiate with creditors on your behalf',
    'Monitor progress and adjust strategy as needed',
    'Provide ongoing education and support',
    'Celebrate your improved credit score and financial health',
  ];

  const whyItMatters = [
    {
      title: 'Lower Interest Rates',
      description: 'Better credit can save you thousands on mortgages, car loans, and credit cards.',
    },
    {
      title: 'Loan Approval',
      description: 'Increase your chances of approval for personal loans, business financing, and mortgages.',
    },
    {
      title: 'Better Insurance Rates',
      description: 'Many insurers use credit scores to determine premiums – better credit means lower costs.',
    },
    {
      title: 'Employment Opportunities',
      description: 'Some employers check credit as part of the hiring process, especially for financial positions.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1758519289022-5f9dea0d8cdc)',
        }}
      >
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-large mb-24">Credit Repair & Financial Coaching</h1>
            <p className="body-large text-secondary mb-48">
              Rebuild your credit profile and secure your financial future with expert guidance and proven strategies.
            </p>
            <a href="#contact" className="btn-primary">
              Start Your Credit Journey
            </a>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-two-column">
            <div>
              <img
                src="https://images.unsplash.com/photo-1762884613665-43e760bb15b2"
                alt="Financial success and planning"
                style={{
                  width: '100%',
                  height: '500px',
                  objectFit: 'cover',
                }}
              />
            </div>
            <div>
              <h2 className="heading-1 mb-24">Take Control of Your Credit</h2>
              <p className="body-large text-secondary mb-32">
                Your credit score impacts nearly every major financial decision you make. From buying a home to starting a business, good credit opens doors and saves you money.
              </p>
              <p className="body-regular text-secondary mb-32">
                Unfortunately, credit problems can happen to anyone – medical bills, job loss, divorce, or simple mistakes. The good news is that credit can be repaired with the right approach and expert guidance.
              </p>
              <p className="body-regular text-secondary">
                Our credit repair specialists have helped hundreds of clients improve their credit scores, remove inaccurate information, and build lasting financial health.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Comprehensive Credit Solutions</h2>
            <p className="body-large text-secondary">
              We offer a full suite of services designed to improve your credit and financial standing.
            </p>
          </div>

          <div className="grid-three-column" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {services.map((service, index) => (
              <div key={index} className="card">
                <h3 className="heading-3 mb-16">{service.title}</h3>
                <p className="body-regular text-secondary">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Why Good Credit Matters</h2>
            <p className="body-large text-secondary">
              Your credit score impacts more areas of your life than you might realize.
            </p>
          </div>

          <div className="grid-three-column" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {whyItMatters.map((item, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <CheckCircle2 size={48} color="#333333" style={{ margin: '0 auto 24px' }} />
                <h3 className="heading-3 mb-16">{item.title}</h3>
                <p className="body-regular text-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">The Sarah Victoria Advantage</h2>
            <p className="body-large text-secondary">
              Work with experienced credit specialists who deliver real results.
            </p>
          </div>

          <div className="grid-three-column">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="card" style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      background: '#fffef2',
                      border: '1px solid #ebeade',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 24px',
                    }}
                  >
                    <Icon size={32} color="#333333" />
                  </div>
                  <h3 className="heading-3 mb-16">{benefit.title}</h3>
                  <p className="body-regular text-secondary">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-two-column">
            <div>
              <h2 className="heading-1 mb-24">Our Credit Repair Process</h2>
              <p className="body-large text-secondary mb-32">
                A proven, step-by-step approach to improving your credit score and financial health.
              </p>
              <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {process.map((step, index) => (
                  <li key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        background: '#333333',
                        color: '#fffef2',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                        fontWeight: '500',
                        flexShrink: 0,
                      }}
                    >
                      {index + 1}
                    </div>
                    <p className="body-regular" style={{ marginTop: '4px' }}>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/5716001/pexels-photo-5716001.jpeg"
                alt="Financial planning and credit improvement"
                style={{
                  width: '100%',
                  height: '500px',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div className="container">
        <ContactForm title="Ready to Improve Your Credit?" />
      </div>
    </div>
  );
};

export default CreditRepair;