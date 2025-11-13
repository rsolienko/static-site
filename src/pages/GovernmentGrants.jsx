import React from 'react';
import { FileCheck, Target, Lightbulb, TrendingUp } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const GovernmentGrants = () => {
  const grantTypes = [
    {
      title: 'Research & Development Grants',
      description: 'Funding for innovation, product development, and technological advancement initiatives.',
      eligibility: 'Tech startups, manufacturing, and innovative businesses',
    },
    {
      title: 'Small Business Grants',
      description: 'Financial support for small and medium enterprises to expand operations and create jobs.',
      eligibility: 'Businesses with fewer than 100 employees',
    },
    {
      title: 'Export & Trade Grants',
      description: 'Support for businesses looking to expand into international markets and increase exports.',
      eligibility: 'Export-ready businesses seeking global growth',
    },
    {
      title: 'Green & Sustainability Grants',
      description: 'Funding for environmentally sustainable practices, clean technology, and energy efficiency.',
      eligibility: 'Businesses implementing sustainable initiatives',
    },
    {
      title: 'Training & Workforce Development',
      description: 'Support for employee training, skills development, and workforce expansion programs.',
      eligibility: 'Businesses investing in employee development',
    },
  ];

  const process = [
    {
      icon: Target,
      title: 'Assessment',
      description: 'We evaluate your business to identify relevant grant opportunities that align with your goals and eligibility.',
    },
    {
      icon: FileCheck,
      title: 'Application Preparation',
      description: 'Our experts prepare comprehensive applications with supporting documentation to maximize approval chances.',
    },
    {
      icon: Lightbulb,
      title: 'Submission & Follow-up',
      description: 'We submit applications on your behalf and maintain communication with grant providers throughout the review process.',
    },
    {
      icon: TrendingUp,
      title: 'Fund Management',
      description: 'Once approved, we help you manage compliance requirements and ensure proper use of grant funds.',
    },
  ];

  const successStories = [
    {
      company: 'Tech Innovations Inc.',
      amount: '$150,000',
      grant: 'R&D Grant',
      result: 'Developed new AI-powered product line',
    },
    {
      company: 'Green Manufacturing Ltd.',
      amount: '$200,000',
      grant: 'Sustainability Grant',
      result: 'Reduced energy costs by 40%',
    },
    {
      company: 'Export Solutions Co.',
      amount: '$100,000',
      grant: 'Trade Expansion Grant',
      result: 'Entered 3 new international markets',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab)',
        }}
      >
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-large mb-24">Government Grants & Funding</h1>
            <p className="body-large text-secondary mb-48">
              Access millions in government funding to fuel your business growth. We help you navigate complex grant programs and secure the funding you deserve.
            </p>
            <a href="#contact" className="btn-primary">
              Explore Grant Opportunities
            </a>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-two-column">
            <div>
              <h2 className="heading-1 mb-24">Unlock Non-Repayable Funding</h2>
              <p className="body-large text-secondary mb-32">
                Government grants represent free money for your business – funding that never needs to be repaid. However, navigating the application process can be complex and time-consuming.
              </p>
              <p className="body-regular text-secondary mb-32">
                That's where we come in. Our team of grant specialists has helped businesses secure over $10 million in government funding. We understand the intricacies of grant programs, eligibility requirements, and application best practices.
              </p>
              <p className="body-regular text-secondary">
                From identifying suitable grants to preparing winning applications and managing compliance, we handle the entire process so you can focus on growing your business.
              </p>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/4968631/pexels-photo-4968631.jpeg"
                alt="Business planning and grants"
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

      {/* Grant Types Section */}
      <section className="section-padding" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Types of Government Grants</h2>
            <p className="body-large text-secondary">
              We specialize in securing funding across multiple grant categories to support various business needs.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {grantTypes.map((grant, index) => (
              <div key={index} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '32px', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 className="heading-3 mb-16">{grant.title}</h3>
                    <p className="body-regular text-secondary mb-16">{grant.description}</p>
                    <p className="body-small">
                      <strong>Typical Eligibility:</strong> {grant.eligibility}
                    </p>
                  </div>
                  <div
                    style={{
                      padding: '12px 20px',
                      background: '#fffef2',
                      border: '1px solid #ebeade',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span className="body-small text-secondary">Available Now</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Our Grant Application Process</h2>
            <p className="body-large text-secondary">
              A systematic approach that maximizes your chances of securing government funding.
            </p>
          </div>

          <div className="grid-three-column" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {process.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="card">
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
                  <h3 className="heading-3 mb-16">{item.title}</h3>
                  <p className="body-regular text-secondary">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="section-padding" style={{ background: '#f6f5e8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
            <h2 className="heading-1 mb-24">Success Stories</h2>
            <p className="body-large text-secondary">
              Real businesses that have secured government funding with our assistance.
            </p>
          </div>

          <div className="grid-three-column">
            {successStories.map((story, index) => (
              <div key={index} className="card">
                <div className="heading-2 mb-16" style={{ color: '#333333' }}>{story.amount}</div>
                <h3 className="heading-3 mb-16">{story.company}</h3>
                <p className="body-small text-secondary mb-16">{story.grant}</p>
                <p className="body-regular">{story.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div className="container">
        <ContactForm title="Ready to Apply for Grants?" />
      </div>
    </div>
  );
};

export default GovernmentGrants;