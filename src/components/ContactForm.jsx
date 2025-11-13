import React, { useState } from 'react';
import { Send } from 'lucide-react';

const ContactForm = ({ title = "Get in Touch" }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - will be connected to backend later
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-section" id="contact">
      <div className="contact-form">
        <h2 className="heading-1 text-center mb-16">{title}</h2>
        <p className="body-regular text-secondary text-center mb-48">
          Ready to take the next step? Contact us today to discuss how we can help you achieve your goals.
        </p>

        {submitted ? (
          <div
            style={{
              textAlign: 'center',
              padding: '40px',
              background: '#f6f5e8',
              borderRadius: '0px',
            }}
          >
            <h3 className="heading-3 mb-16">Thank You!</h3>
            <p className="body-regular text-secondary">
              We've received your message and will get back to you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-input"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="service" className="form-label">
                Service Interest
              </label>
              <select
                id="service"
                name="service"
                className="form-input"
                value={formData.service}
                onChange={handleChange}
                style={{ cursor: 'pointer' }}
              >
                <option value="">Select a service</option>
                <option value="recruitment">Recruitment</option>
                <option value="financing">Business Financing</option>
                <option value="grants">Government Grants</option>
                <option value="credit">Credit Repair</option>
                <option value="mortgages">Mortgages</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              Send Message
              <Send size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactForm;