import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info */}
          <div>
            <h3 className="heading-3 mb-24">SARAH VICTORIA</h3>
            <p className="body-regular text-secondary mb-32">
              Your trusted partner in recruitment, financing, and business consulting. Building success together.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={18} style={{ marginTop: '2px', flexShrink: 0 }} />
                <span className="body-small">
                  5343 Dundas St W, Suite 601<br />
                  Toronto ON M9B 6H8
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={18} style={{ flexShrink: 0 }} />
                <a href="tel:1-833-275-4553" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  1-833-275-4553
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={18} style={{ flexShrink: 0 }} />
                <a href="mailto:business@sarah-victoria.com" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  business@sarah-victoria.com
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="heading-3 mb-24">Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>
                <Link to="/recruitment" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  Recruitment
                </Link>
              </li>
              <li>
                <Link to="/financing" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  Business Financing
                </Link>
              </li>
              <li>
                <Link to="/grants" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  Government Grants
                </Link>
              </li>
              <li>
                <Link to="/credit-repair" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  Credit Repair
                </Link>
              </li>
              <li>
                <Link to="/mortgages" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  Mortgages
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="heading-3 mb-24">Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>
                <Link to="/" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  About Us
                </Link>
              </li>
              <li>
                <a href="#contact" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="heading-3 mb-24">Legal</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>
                <a href="#privacy" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="body-small" style={{ color: '#666666', textDecoration: 'none' }}>
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="body-small">
            © {new Date().getFullYear()} Sarah Victoria. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;