import React from 'react';
import { Home, Building2, Key, CheckCircle2 } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Mortgages = () => {
  const mortgageTypes = [
    {
      icon: Home,
      title: 'Residential Mortgages',
      description: 'Finance your dream home with competitive rates and flexible terms designed for homebuyers and homeowners.',
      features: [
        'First-time buyer programs',
        'Purchase and refinance options',
        'Fixed and variable rate mortgages',
        'Pre-approval services',
        'Rates starting from 2.99%',
      ],
      image: 'https://images.unsplash.com/photo-1758695537300-cc5f7c85a578',
    },
    {
      icon: Building2,
      title: 'Commercial Mortgages',
      description: 'Secure financing for commercial properties including office buildings, retail spaces, and industrial properties.',
      features: [
        'Property purchases up to $10M+',
        'Terms from 5 to 25 years',
        'Competitive commercial rates',
        'Quick approval process',
        'Flexible down payment options',
      ],
      image: 'https://images.pexels.com/photos/443383/pexels-photo-443383.jpeg',
    },
    {
      icon: Key,
      title: 'Private Mortgages',
      description: 'Alternative financing solutions for unique situations where traditional mortgages may not be available.',
      features: [
        'Fast approval (48-72 hours)',
        'Flexible qualification criteria',
        'Short-term solutions available',
        'Bridge financing options',
        'Solutions for credit challenges',
      ],
      image: 'https://images.unsplash.com/photo-1729855637715-99192904aac5',
    },
  ];

  const benefits = [
    'Access to multiple lenders and best rates',
    'Expert guidance throughout the entire process',
    'Fast pre-approvals and processing',
    'Flexible terms tailored to your situation',
    'No upfront fees or hidden costs',
    'Support from application to closing',
  ];

  const process = [
    {
      title: 'Initial Consultation',
      description: 'We discuss your needs, financial situation, and mortgage goals to determine the best options.',
    },
    {
      title: 'Pre-Approval',
      description: 'Get pre-approved to understand your budget and strengthen your negotiating position.',
    },
    {
      title: 'Property Search',
      description: 'Shop for your property with confidence knowing your financing is secured.',
    },
    {
      title: 'Application & Approval',
      description: 'We submit your application to lenders and manage the approval process.',
    },
    {
      title: 'Closing',
      description: 'Finalize your mortgage and take possession of your property.',
    },
  ];

  const rateComparison = [
    { term: '1 Year Fixed', rate: '5.49%' },
    { term: '3 Year Fixed', rate: '4.99%' },
    { term: '5 Year Fixed', rate: '4.64%' },
    { term: '5 Year Variable', rate: '5.95%' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1758695537300-cc5f7c85a578)',
        }}
      >
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-large mb-24">Mortgage Solutions for Every Need</h1>
            <p className="body-large text-secondary mb-48">
              Whether you're buying your first home, expanding your business, or refinancing, we help you secure the best mortgage rates and terms.
            </p>
            <a href="#contact" className="btn-primary">
              Get Pre-Approved Today
            </a>
          </div>
        </div>
      </section>

      {/* Rate Comparison Section */}
      <section className="section-padding-small" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 48px' }}>
            <h2 className="heading-2 mb-16">Current Mortgage Rates</h2>
            <p className="body-regular text-secondary">
              Sample rates as of {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}. Actual rates may vary based on qualification.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            {rateComparison.map((item, index) => (
              <div
                key={index}
                style={{
                  background: '#ffffff',
                  border: '1px solid #ebeade',
                  padding: '32px',
                  textAlign: 'center',
                }}
              >
                <p className="body-small text-secondary mb-8">{item.term}</p>
                <p className="hero-medium">{item.rate}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mortgage Types Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Mortgage Options for Every Situation</h2>
            <p className="body-large text-secondary">
              We offer a complete range of mortgage solutions tailored to your unique needs.
            </p>
          </div>

          {mortgageTypes.map((mortgage, index) => {
            const Icon = mortgage.icon;
            return (
              <div
                key={index}
                className="grid-two-column"
                style={{ marginBottom: index < mortgageTypes.length - 1 ? '80px' : '0' }}
              >
                {index % 2 === 0 ? (
                  <>
                    <div>
                      <div
                        style={{
                          width: '64px',
                          height: '64px',
                          background: '#f6f5e8',
                          border: '1px solid #ebeade',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '24px',
                        }}
                      >
                        <Icon size={32} color="#333333" />
                      </div>
                      <h3 className="heading-2 mb-16">{mortgage.title}</h3>
                      <p className="body-large text-secondary mb-24">{mortgage.description}</p>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {mortgage.features.map((feature, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                            <CheckCircle2 size={20} color="#333333" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span className="body-regular">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <img
                        src={mortgage.image}
                        alt={mortgage.title}
                        style={{
                          width: '100%',
                          height: '450px',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <img
                        src={mortgage.image}
                        alt={mortgage.title}
                        style={{
                          width: '100%',
                          height: '450px',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          width: '64px',
                          height: '64px',
                          background: '#f6f5e8',
                          border: '1px solid #ebeade',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '24px',
                        }}
                      >
                        <Icon size={32} color="#333333" />
                      </div>
                      <h3 className="heading-2 mb-16">{mortgage.title}</h3>
                      <p className="body-large text-secondary mb-24">{mortgage.description}</p>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {mortgage.features.map((feature, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                            <CheckCircle2 size={20} color="#333333" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span className="body-regular">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">The Mortgage Process</h2>
            <p className="body-large text-secondary">
              A clear, step-by-step journey from application to home ownership.
            </p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {process.map((step, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  gap: '24px',
                  marginBottom: index < process.length - 1 ? '40px' : '0',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    background: '#333333',
                    color: '#fffef2',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    fontWeight: '500',
                    flexShrink: 0,
                  }}
                >
                  {index + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 className="heading-3 mb-12">{step.title}</h3>
                  <p className="body-regular text-secondary">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-two-column">
            <div>
              <h2 className="heading-1 mb-24">Why Choose Sarah Victoria for Your Mortgage</h2>
              <p className="body-large text-secondary mb-32">
                As experienced mortgage professionals, we work with multiple lenders to find you the best rates and terms for your unique situation.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {benefits.map((benefit, index) => (
                  <li key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <CheckCircle2 size={20} color="#333333" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span className="body-regular">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1587582423116-ec07293f0395"
                alt="New construction and property"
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
        <ContactForm title="Ready to Get Pre-Approved?" />
      </div>
    </div>
  );
};

export default Mortgages;