import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faFacebookF, 
  faTwitter, 
  faInstagram, 
  faLinkedinIn 
} from '@fortawesome/free-brands-svg-icons';
import logoImage from '../../assets/logo.png';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isExplorePage = location.pathname === '/explore';

  const handleAskAIClick = () => {
    // Save current path for redirect after sign in
    try {
      sessionStorage.setItem('tasteOriginPath', location.pathname);
    } catch {
      // ignore storage errors
    }

    // Navigate to AI picks - the AIPicks page will handle the same flow:
    // - Check if signed in, show PersonalizeModal if not
    // - Check subscription, navigate to pricing if no subscription
    // - Show TasteSurveyModal if needed, or show AI Picks content
    navigate('/ai-picks', { replace: true });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Content Area */}
        <div className="footer-main">
          {/* Brand Section */}
          <div className="brand-section">
            <div className="logo-container">
              <img src={logoImage} alt="KyaKhao Logo" className="footer-logo" />
            </div>
            <p className="tagline">
              Your ultimate guide to delicious recipes and culinary inspiration.
            </p>
            <div className="social-icons">
              <a href="#" className="social-link">
                <FontAwesomeIcon icon={faFacebookF} />
              </a>
              <a href="#" className="social-link">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a href="#" className="social-link">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a href="#" className="social-link">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="nav-columns">
            <div className="nav-column">
              <h3 className="column-title">Product</h3>
              <ul className="column-links">
                <li><a href="#" className="nav-link">Overview</a></li>
                <li><a href="/privacy-policy" className="nav-link">Privacy Policy</a></li>
                <li><a href="/contact" className="nav-link">Contact Us</a></li>
                <li><a href="/faqs" className="nav-link">FAQs</a></li>
              </ul>
            </div>

            <div className="nav-column">
              <h3 className="column-title">Resources</h3>
              <ul className="column-links">
                <li><a href="#" className="nav-link">Blog</a></li>
                <li><a href="#" className="nav-link">Newsletter</a></li>
                <li><a href="#" className="nav-link">Events</a></li>
                <li><a href="#" className="nav-link">Help Center</a></li>
              </ul>
            </div>

            <div className="nav-column">
              <h3 className="column-title">Company</h3>
              <ul className="column-links">
                <li><a href="/about" className="nav-link">About Us</a></li>
                <li><a href="#" className="nav-link">Careers</a></li>
                <li><a href="#" className="nav-link">Press</a></li>
                <li><a href="#" className="nav-link">Partners</a></li>
              </ul>
            </div>

            <div className="nav-column">
              <h3 className="column-title">Legal</h3>
              <ul className="column-links">
                <li><a href="#" className="nav-link">Terms</a></li>
                <li><a href="#" className="nav-link">Privacy</a></li>
                <li><a href="#" className="nav-link">Cookies</a></li>
                <li><a href="#" className="nav-link">Licenses</a></li>
              </ul>
            </div>
          </div>

          {/* Red Icon - On All Pages */}
            <div className="red-icon-container">
            <div className="red-icon" onClick={handleAskAIClick} style={{ cursor: 'pointer' }}>
              <svg width="110" height="51" viewBox="0 0 146 68" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_dd_871_1824)">
<rect x="2" y="2" width="142" height="64" rx="32" fill="#D42814"/>
<path d="M43.1253 30.875L38.292 29.0625L43.1253 27.2482L44.9378 22.4167L46.752 27.2482L51.5836 29.0625L46.752 30.875L44.9378 35.7083L43.1253 30.875ZM33.4586 40.5417L27.417 38.125L33.4586 35.7083L35.8753 29.6667L38.292 35.7083L44.3336 38.125L38.292 40.5417L35.8753 46.5833L33.4586 40.5417Z" fill="white"/>
<path d="M66.94 39.34H61.38L60.46 42H57.52L62.54 28.02H65.8L70.82 42H67.86L66.94 39.34ZM66.18 37.1L64.16 31.26L62.14 37.1H66.18ZM76.9364 42.18C76.0297 42.18 75.2164 42.02 74.4964 41.7C73.7764 41.3667 73.2031 40.92 72.7764 40.36C72.3631 39.8 72.1364 39.18 72.0964 38.5H74.9164C74.9697 38.9267 75.1764 39.28 75.5364 39.56C75.9097 39.84 76.3697 39.98 76.9164 39.98C77.4497 39.98 77.8631 39.8733 78.1564 39.66C78.4631 39.4467 78.6164 39.1733 78.6164 38.84C78.6164 38.48 78.4297 38.2133 78.0564 38.04C77.6964 37.8533 77.1164 37.6533 76.3164 37.44C75.4897 37.24 74.8097 37.0333 74.2764 36.82C73.7564 36.6067 73.3031 36.28 72.9164 35.84C72.5431 35.4 72.3564 34.8067 72.3564 34.06C72.3564 33.4467 72.5297 32.8867 72.8764 32.38C73.2364 31.8733 73.7431 31.4733 74.3964 31.18C75.0631 30.8867 75.8431 30.74 76.7364 30.74C78.0564 30.74 79.1097 31.0733 79.8964 31.74C80.6831 32.3933 81.1164 33.28 81.1964 34.4H78.5164C78.4764 33.96 78.2897 33.6133 77.9564 33.36C77.6364 33.0933 77.2031 32.96 76.6564 32.96C76.1497 32.96 75.7564 33.0533 75.4764 33.24C75.2097 33.4267 75.0764 33.6867 75.0764 34.02C75.0764 34.3933 75.2631 34.68 75.6364 34.88C76.0097 35.0667 76.5897 35.26 77.3764 35.46C78.1764 35.66 78.8364 35.8667 79.3564 36.08C79.8764 36.2933 80.3231 36.6267 80.6964 37.08C81.0831 37.52 81.2831 38.1067 81.2964 38.84C81.2964 39.48 81.1164 40.0533 80.7564 40.56C80.4097 41.0667 79.9031 41.4667 79.2364 41.76C78.5831 42.04 77.8164 42.18 76.9364 42.18ZM90.1548 42L86.3948 37.28V42H83.5948V27.2H86.3948V35.62L90.1148 30.92H93.7548L88.8748 36.48L93.7948 42L90.1548 42ZM108.6 39.34H103.04L102.12 42H99.1802L104.2 28.02L107.46 28.02L112.48 42H109.52L108.6 39.34ZM107.84 37.1L105.82 31.26L103.8 37.1H107.84ZM117.157 28.04V42H114.357V28.04H117.157Z" fill="white"/>
</g>
<defs>
<filter id="filter0_dd_871_1824" x="0" y="0" width="146" height="68" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
<feFlood floodOpacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="0.5"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.0901961 0 0 0 0 0.101961 0 0 0 0 0.121569 0 0 0 0.07 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_871_1824"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.0901961 0 0 0 0 0.101961 0 0 0 0 0.121569 0 0 0 0.12 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_871_1824" result="effect2_dropShadow_871_1824"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_871_1824" result="shape"/>
</filter>
</defs>
</svg>

              </div>
            </div>
        </div>

        {/* Separator Line */}
        <div className="footer-separator"></div>

        {/* Copyright Section */}
        <div className="copyright-section">
          <p className="copyright-text">© 2025 KyaKhao. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
