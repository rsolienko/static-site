import React from 'react';
import { CreditCard, TrendingUp, Clock, Shield } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const BusinessFinancing = () => {
  const services = [
    {
      icon: CreditCard,
      title: 'Lines of Credit',
      description: 'Flexible revolving credit lines that give you access to funds when you need them. Perfect for managing cash flow and seizing growth opportunities.',
      features: ['Up to $500,000 available', 'Competitive interest rates', 'Quick approval process', 'No collateral required for qualified businesses'],
    },
    {
      icon: TrendingUp,
      title: 'Business Loans',
      description: 'Term loans designed to fuel expansion, purchase equipment, or invest in your business infrastructure with predictable monthly payments.',
      features: ['Loans from $10,000 to $5 million', 'Terms from 1 to 10 years', 'Fixed or variable rates', 'Multiple use cases supported'],
    },
    {
      icon: Clock,
      title: 'Short-Term Financing',
      description: 'Fast access to working capital for immediate business needs, seasonal fluctuations, or urgent opportunities that cannot wait.',
      features: ['Quick funding (24-48 hours)', 'Flexible repayment terms', 'Minimal documentation', 'Ideal for urgent cash needs'],
    },
  ];

  const benefits = [
    {
      title: 'Fast Approval',
      description: 'Get decisions quickly with our streamlined application process. Most applications are reviewed within 24-48 hours.',
    },
    {
      title: 'Flexible Terms',
      description: 'Customized financing solutions tailored to your business cash flow and growth objectives.',
    },
    {
      title: 'Expert Guidance',
      description: 'Work with experienced financing specialists who understand your industry and business challenges.',
    },
    {
      title: 'No Hidden Fees',
      description: 'Transparent pricing with clear terms. No surprises, just straightforward business financing.',
    },
  ];

  const steps = [
    'Submit your application online or schedule a consultation',
    'Provide basic business and financial documentation',
    'Receive a financing proposal tailored to your needs',
    'Review terms and finalize your agreement',
    'Access funds quickly and start growing your business',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1759429255330-51145b170dad)',
        }}
      >
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-large mb-24">Business Financing Solutions</h1>
            <p className="body-large text-secondary mb-48">
              Access the capital you need to grow your business with flexible financing options designed for today's entrepreneurs.
            </p>
            <a href="#contact" className="btn-primary">
              Apply for Financing
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Financing Options for Every Need</h2>
            <p className="body-large text-secondary">
              Whether you need working capital, equipment financing, or expansion funds, we have a solution that fits.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="card">
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '32px', flexWrap: 'wrap' }}>
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        background: '#f6f5e8',
                        border: '1px solid #ebeade',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={32} color="#333333" />
                    </div>
                    <div style={{ flex: 1, minWidth: '300px' }}>
                      <h3 className="heading-2 mb-16">{service.title}</h3>
                      <p className="body-large text-secondary mb-24">{service.description}</p>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {service.features.map((feature, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                            <div
                              style={{
                                width: '6px',
                                height: '6px',
                                background: '#333333',
                                borderRadius: '50%',
                                marginTop: '8px',
                                flexShrink: 0,
                              }}
                            />
                            <span className="body-regular text-secondary">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Why Finance with Sarah Victoria</h2>
            <p className="body-large text-secondary">
              Experience the difference of working with a financing partner who puts your success first.
            </p>
          </div>

          <div className="grid-three-column" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {benefits.map((benefit, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <Shield size={48} color="#333333" style={{ margin: '0 auto 24px' }} />
                <h3 className="heading-3 mb-16">{benefit.title}</h3>
                <p className="body-regular text-secondary">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-two-column">
            <div>
              <img
                src="https://images.unsplash.com/photo-1559067096-49ebca3406aa"
                alt="Investment and business planning"
                style={{
                  width: '100%',
                  height: '500px',
                  objectFit: 'cover',
                }}
              />
            </div>
            <div>
              <h2 className="heading-1 mb-24">Simple Application Process</h2>
              <p className="body-large text-secondary mb-32">
                Getting the financing you need shouldn't be complicated. Our streamlined process gets you from application to funding quickly.
              </p>
              <ol style={{ listStyle: 'none', counter: 'reset', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {steps.map((step, index) => (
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
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div className="container">
        <ContactForm title="Ready to Secure Financing?" />
      </div>
    </div>
  );
};

export default BusinessFinancing;