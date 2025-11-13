import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, DollarSign, FileText, TrendingUp, Home as HomeIcon, Award } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Home = () => {
  const services = [
    {
      icon: Users,
      title: 'Recruitment Services',
      description: 'Connect with top talent across construction, healthcare, and administrative sectors.',
      link: '/recruitment',
    },
    {
      icon: DollarSign,
      title: 'Business Financing',
      description: 'Access flexible financing solutions including lines of credit, loans, and working capital.',
      link: '/financing',
    },
    {
      icon: FileText,
      title: 'Government Grants',
      description: 'Navigate funding opportunities and secure grants to fuel your business growth.',
      link: '/grants',
    },
    {
      icon: TrendingUp,
      title: 'Credit Repair',
      description: 'Rebuild your credit profile with expert guidance and proven strategies.',
      link: '/credit-repair',
    },
    {
      icon: HomeIcon,
      title: 'Mortgage Solutions',
      description: 'Find the perfect mortgage for residential, commercial, or private property needs.',
      link: '/mortgages',
    },
  ];

  const stats = [
    { number: '500+', label: 'Successful Placements' },
    { number: '$50M+', label: 'Financing Secured' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '15+', label: 'Years Experience' },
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
            <h1 className="hero-large mb-24">
              Building Success Through Strategic Partnerships
            </h1>
            <p className="body-large text-secondary mb-48">
              Expert recruitment, financing, and consulting services designed to help your business thrive in today's competitive landscape.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#contact" className="btn-primary">
                Get Started
                <ArrowRight size={16} />
              </a>
              <Link to="/recruitment" className="btn-secondary">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding-small" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div className="grid-three-column" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {stats.map((stat, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <h3 className="hero-medium mb-16">{stat.number}</h3>
                <p className="body-regular text-secondary">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-two-column">
            <div>
              <h2 className="heading-1 mb-24">Your Partner in Growth</h2>
              <p className="body-large text-secondary mb-32">
                Sarah Victoria is a full-service consulting firm specializing in recruitment, business financing, and strategic growth solutions. We understand that every business faces unique challenges, and we're here to provide tailored solutions that drive real results.
              </p>
              <p className="body-regular text-secondary mb-32">
                With over 15 years of industry experience, our team has helped hundreds of businesses secure the talent, capital, and guidance they need to succeed. From startups to established enterprises, we're committed to building lasting partnerships based on trust, expertise, and measurable outcomes.
              </p>
              <Link to="/recruitment" className="btn-primary">
                Learn More
                <ArrowRight size={16} />
              </Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1758518725921-1eb74ed293be"
                alt="Professional business meeting"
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

      {/* Services Section */}
      <section className="section-padding" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Comprehensive Business Solutions</h2>
            <p className="body-large text-secondary">
              We offer a complete suite of services designed to support your business at every stage of growth.
            </p>
          </div>

          <div className="grid-three-column">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="card">
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      background: '#fffef2',
                      border: '1px solid #ebeade',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '24px',
                    }}
                  >
                    <Icon size={24} color="#333333" />
                  </div>
                  <h3 className="heading-3 mb-16">{service.title}</h3>
                  <p className="body-regular text-secondary mb-24">{service.description}</p>
                  <Link to={service.link} className="btn-secondary">
                    Learn More
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Why Choose Sarah Victoria</h2>
            <p className="body-large text-secondary">
              We combine deep industry expertise with a personalized approach to deliver exceptional results.
            </p>
          </div>

          <div className="grid-three-column">
            <div style={{ textAlign: 'center' }}>
              <Award size={48} color="#333333" style={{ margin: '0 auto 24px' }} />
              <h3 className="heading-3 mb-16">Proven Expertise</h3>
              <p className="body-regular text-secondary">
                Over 15 years of experience delivering results across multiple industries.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Users size={48} color="#333333" style={{ margin: '0 auto 24px' }} />
              <h3 className="heading-3 mb-16">Personalized Service</h3>
              <p className="body-regular text-secondary">
                Tailored solutions designed specifically for your unique business needs.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <TrendingUp size={48} color="#333333" style={{ margin: '0 auto 24px' }} />
              <h3 className="heading-3 mb-16">Measurable Results</h3>
              <p className="body-regular text-secondary">
                We focus on outcomes that matter – revenue growth, cost savings, and efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div className="container">
        <ContactForm />
      </div>
    </div>
  );
};

export default Home;