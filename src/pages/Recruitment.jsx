import React from 'react';
import { CheckCircle2, Users, Briefcase, HardHat } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Recruitment = () => {
  const services = [
    {
      icon: HardHat,
      title: 'Construction Recruitment',
      description: 'From skilled laborers to project managers, we connect you with experienced construction professionals who can deliver quality results on time and within budget.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5',
    },
    {
      icon: Users,
      title: 'Healthcare Recruitment',
      description: 'Access a network of qualified healthcare professionals including nurses, physicians, specialists, and administrative staff for your medical facilities.',
      image: 'https://images.unsplash.com/photo-1516841273335-e39b37888115',
    },
    {
      icon: Briefcase,
      title: 'Administrative Recruitment',
      description: 'Find skilled administrative professionals who can streamline operations, manage teams, and drive organizational efficiency.',
      image: 'https://images.unsplash.com/photo-1758518725921-1eb74ed293be',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We begin by understanding your specific staffing needs, company culture, and role requirements.',
    },
    {
      step: '02',
      title: 'Candidate Sourcing',
      description: 'Our team leverages extensive networks and proven recruiting strategies to identify top candidates.',
    },
    {
      step: '03',
      title: 'Screening & Vetting',
      description: 'We conduct thorough background checks, skills assessments, and interviews to ensure quality matches.',
    },
    {
      step: '04',
      title: 'Placement & Support',
      description: 'We facilitate the hiring process and provide ongoing support to ensure successful integration.',
    },
  ];

  const benefits = [
    'Access to pre-screened, qualified candidates',
    'Reduced time-to-hire and recruitment costs',
    'Industry-specific expertise and market insights',
    'Flexible staffing solutions (temporary, contract, permanent)',
    'Compliance and regulatory guidance',
    'Ongoing support and candidate follow-up',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1758518726869-01aff69a56e3)',
        }}
      >
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-large mb-24">Expert Recruitment Services</h1>
            <p className="body-large text-secondary mb-48">
              Connect with top talent across construction, healthcare, and administrative sectors. We deliver quality candidates who drive results.
            </p>
            <a href="#contact" className="btn-primary">
              Start Hiring Today
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Specialized Recruitment Solutions</h2>
            <p className="body-large text-secondary">
              Our industry-focused approach ensures you get candidates with the right skills, experience, and cultural fit.
            </p>
          </div>

          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="grid-two-column" style={{ marginBottom: index < services.length - 1 ? '80px' : '0' }}>
                {index % 2 === 0 ? (
                  <>
                    <div>
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          background: '#f6f5e8',
                          border: '1px solid #ebeade',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '24px',
                        }}
                      >
                        <Icon size={28} color="#333333" />
                      </div>
                      <h3 className="heading-2 mb-16">{service.title}</h3>
                      <p className="body-large text-secondary">{service.description}</p>
                    </div>
                    <div>
                      <img
                        src={service.image}
                        alt={service.title}
                        style={{
                          width: '100%',
                          height: '400px',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <img
                        src={service.image}
                        alt={service.title}
                        style={{
                          width: '100%',
                          height: '400px',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          background: '#f6f5e8',
                          border: '1px solid #ebeade',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '24px',
                        }}
                      >
                        <Icon size={28} color="#333333" />
                      </div>
                      <h3 className="heading-2 mb-16">{service.title}</h3>
                      <p className="body-large text-secondary">{service.description}</p>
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
            <h2 className="heading-1 mb-24">Our Recruitment Process</h2>
            <p className="body-large text-secondary">
              A proven methodology that delivers quality candidates efficiently and effectively.
            </p>
          </div>

          <div className="grid-three-column" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {process.map((item, index) => (
              <div key={index} className="card">
                <div className="hero-medium mb-16" style={{ color: '#bcbbb4' }}>{item.step}</div>
                <h3 className="heading-3 mb-16">{item.title}</h3>
                <p className="body-regular text-secondary">{item.description}</p>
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
              <h2 className="heading-1 mb-24">Why Choose Our Recruitment Services</h2>
              <p className="body-large text-secondary mb-32">
                Partner with a recruitment firm that understands your industry and delivers measurable results.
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
                src="https://images.unsplash.com/photo-1624727828489-a1e03b79bba8"
                alt="Healthcare professional"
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
        <ContactForm title="Ready to Find Your Next Hire?" />
      </div>
    </div>
  );
};

export default Recruitment;