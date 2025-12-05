import React, { useState, useEffect } from 'react';
import PrivacyPolicyHeroBanner from '../components/PrivacyPolicyHeroBanner/PrivacyPolicyHeroBanner';
import './PrivacyPolicy.css';

// SVG Icon Components
const DocumentIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M13.125 1.75H5.25C4.78587 1.75 4.34075 1.93437 4.01256 2.26256C3.68437 2.59075 3.5 3.03587 3.5 3.5V17.5C3.5 17.9641 3.68437 18.4092 4.01256 18.7374C4.34075 19.0656 4.78587 19.25 5.25 19.25H15.75C16.2141 19.25 16.6592 19.0656 16.9874 18.7374C17.3156 18.4092 17.5 17.9641 17.5 17.5V6.125L13.125 1.75Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.25 1.75V5.25C12.25 5.71413 12.4344 6.15925 12.7626 6.48744C13.0908 6.81563 13.5359 7 14 7H17.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8.75 7.875H7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 11.375H7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 14.875H7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DatabaseIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M7 4.66663C9.8995 4.66663 12.25 3.88312 12.25 2.91663C12.25 1.95013 9.8995 1.16663 7 1.16663C4.1005 1.16663 1.75 1.95013 1.75 2.91663C1.75 3.88312 4.1005 4.66663 7 4.66663Z" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1.75 2.91663V11.0833C1.75 11.5474 2.30312 11.9925 3.28769 12.3207C4.27226 12.6489 5.60761 12.8333 7 12.8333C8.39239 12.8333 9.72774 12.6489 10.7123 12.3207C11.6969 11.9925 12.25 11.5474 12.25 11.0833V2.91663" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1.75 7C1.75 7.46413 2.30312 7.90925 3.28769 8.23744C4.27226 8.56563 5.60761 8.75 7 8.75C8.39239 8.75 9.72774 8.56563 10.7123 8.23744C11.6969 7.90925 12.25 7.46413 12.25 7" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const GearIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M5.6433 2.41271C5.67544 2.07458 5.8325 1.76057 6.08378 1.53204C6.33506 1.30351 6.66252 1.17688 7.00218 1.17688C7.34184 1.17688 7.6693 1.30351 7.92058 1.53204C8.17186 1.76057 8.32891 2.07458 8.36105 2.41271C8.38037 2.63115 8.45203 2.84171 8.56996 3.02658C8.6879 3.21145 8.84864 3.36519 9.03857 3.47478C9.22851 3.58437 9.44205 3.64658 9.66113 3.65616C9.8802 3.66574 10.0984 3.62239 10.2971 3.5298C10.6058 3.38967 10.9555 3.36939 11.2783 3.47291C11.6011 3.57644 11.8738 3.79635 12.0434 4.08986C12.2129 4.38337 12.2672 4.72946 12.1957 5.0608C12.1241 5.39213 11.9319 5.68499 11.6563 5.88238C11.4769 6.00829 11.3304 6.17557 11.2293 6.37006C11.1281 6.56456 11.0753 6.78054 11.0753 6.99976C11.0753 7.21897 11.1281 7.43496 11.2293 7.62945C11.3304 7.82394 11.4769 7.99122 11.6563 8.11713C11.9319 8.31452 12.1241 8.60738 12.1957 8.93871C12.2672 9.27005 12.2129 9.61615 12.0434 9.90965C11.8738 10.2032 11.6011 10.4231 11.2783 10.5266C10.9555 10.6301 10.6058 10.6098 10.2971 10.4697C10.0984 10.3771 9.8802 10.3338 9.66113 10.3434C9.44205 10.3529 9.22851 10.4151 9.03857 10.5247C8.84864 10.6343 8.6879 10.7881 8.56996 10.9729C8.45203 11.1578 8.38037 11.3684 8.36105 11.5868C8.32891 11.9249 8.17186 12.2389 7.92058 12.4675C7.6693 12.696 7.34184 12.8226 7.00218 12.8226C6.66252 12.8226 6.33506 12.696 6.08378 12.4675C5.8325 12.2389 5.67544 11.9249 5.6433 11.5868C5.62402 11.3683 5.55236 11.1576 5.43439 10.9727C5.31642 10.7878 5.15562 10.634 4.96561 10.5244C4.77559 10.4148 4.56196 10.3526 4.34281 10.3431C4.12366 10.3336 3.90544 10.377 3.70664 10.4697C3.39799 10.6098 3.04824 10.6301 2.72547 10.5266C2.4027 10.4231 2.12999 10.2032 1.96042 9.90965C1.79085 9.61615 1.73655 9.27005 1.8081 8.93871C1.87964 8.60738 2.0719 8.31452 2.34747 8.11713C2.52691 7.99122 2.6734 7.82394 2.77452 7.62945C2.87565 7.43496 2.92844 7.21897 2.92844 6.99976C2.92844 6.78054 2.87565 6.56456 2.77452 6.37006C2.6734 6.17557 2.52691 6.00829 2.34747 5.88238C2.07229 5.68489 1.88037 5.39214 1.809 5.06104C1.73763 4.72993 1.79191 4.38411 1.96129 4.0908C2.13068 3.79748 2.40307 3.57762 2.72552 3.47394C3.04798 3.37026 3.39746 3.39017 3.70605 3.5298C3.90483 3.62239 4.12299 3.66574 4.34206 3.65616C4.56114 3.64658 4.77468 3.58437 4.96462 3.47478C5.15455 3.36519 5.31529 3.21145 5.43322 3.02658C5.55116 2.84171 5.62282 2.63115 5.64214 2.41271" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 8.75C7.9665 8.75 8.75 7.9665 8.75 7C8.75 6.0335 7.9665 5.25 7 5.25C6.0335 5.25 5.25 6.0335 5.25 7C5.25 7.9665 6.0335 8.75 7 8.75Z" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const GlobeIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M7.0013 12.8333C10.223 12.8333 12.8346 10.2216 12.8346 6.99996C12.8346 3.7783 10.223 1.16663 7.0013 1.16663C3.77964 1.16663 1.16797 3.7783 1.16797 6.99996C1.16797 10.2216 3.77964 12.8333 7.0013 12.8333Z" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7.0013 1.16663C5.50344 2.73938 4.66797 4.82806 4.66797 6.99996C4.66797 9.17186 5.50344 11.2605 7.0013 12.8333C8.49917 11.2605 9.33464 9.17186 9.33464 6.99996C9.33464 4.82806 8.49917 2.73938 7.0013 1.16663Z" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1.16797 7H12.8346" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ShieldIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M11.6654 7.58331C11.6654 10.5 9.6237 11.9583 7.19703 12.8041C7.06996 12.8472 6.93193 12.8451 6.8062 12.7983C4.3737 11.9583 2.33203 10.5 2.33203 7.58331V3.49998C2.33203 3.34527 2.39349 3.19689 2.50289 3.0875C2.61228 2.9781 2.76065 2.91664 2.91536 2.91664C4.08203 2.91664 5.54036 2.21664 6.55536 1.32998C6.67895 1.22439 6.83615 1.16638 6.9987 1.16638C7.16124 1.16638 7.31845 1.22439 7.44203 1.32998C8.46286 2.22248 9.91536 2.91664 11.082 2.91664C11.2367 2.91664 11.3851 2.9781 11.4945 3.0875C11.6039 3.19689 11.6654 3.34527 11.6654 3.49998V7.58331Z" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UserCheckIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M9.33203 6.41667L10.4987 7.58333L12.832 5.25" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9.33464 12.25V11.0833C9.33464 10.4645 9.0888 9.871 8.65122 9.43342C8.21363 8.99583 7.62014 8.75 7.0013 8.75H3.5013C2.88246 8.75 2.28897 8.99583 1.85139 9.43342C1.4138 9.871 1.16797 10.4645 1.16797 11.0833V12.25" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.2513 6.41667C6.53997 6.41667 7.58464 5.372 7.58464 4.08333C7.58464 2.79467 6.53997 1.75 5.2513 1.75C3.96264 1.75 2.91797 2.79467 2.91797 4.08333C2.91797 5.372 3.96264 6.41667 5.2513 6.41667Z" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EnvelopeIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12.8346 4.08337L7.58989 7.42412C7.41191 7.5275 7.20975 7.58195 7.00393 7.58195C6.79811 7.58195 6.59595 7.5275 6.41797 7.42412L1.16797 4.08337" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11.668 2.33337H2.33464C1.6903 2.33337 1.16797 2.85571 1.16797 3.50004V10.5C1.16797 11.1444 1.6903 11.6667 2.33464 11.6667H11.668C12.3123 11.6667 12.8346 11.1444 12.8346 10.5V3.50004C12.8346 2.85571 12.3123 2.33337 11.668 2.33337Z" stroke="currentColor" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Function to get icon component for a section
const getSectionIcon = (sectionId) => {
  switch (sectionId) {
    case 'terms-of-use':
      return DocumentIcon;
    case 'acceptance-of-terms':
    case 'third-party-links':
    case 'modifications-to-service':
      return DatabaseIcon;
    case 'nature-of-service':
    case 'governing-law':
      return GearIcon;
    case 'publicly-available-menu':
    case 'restaurant-rights':
      return GlobeIcon;
    case 'user-account':
    case 'limitation-of-liability':
    case 'termination':
      return ShieldIcon;
    case 'ai-recommendations':
      return UserCheckIcon;
    case 'intellectual-property':
    case 'user-conduct':
      return GearIcon;
    case 'contact':
      return EnvelopeIcon;
    default:
      return DatabaseIcon; // Default fallback
  }
};

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('terms-of-use');

  const sections = [
    { id: 'terms-of-use', title: 'Terms of Use' },
    { id: 'acceptance-of-terms', title: 'Acceptance of Terms' },
    { id: 'nature-of-service', title: 'Nature of Service' },
    { id: 'publicly-available-menu', title: 'Publicly Available Menu' },
    { id: 'user-account', title: 'User Account' },
    { id: 'ai-recommendations', title: 'AI Recommendations' },
    { id: 'user-conduct', title: 'User Conduct' },
    { id: 'intellectual-property', title: 'Intellectual Property' },
    { id: 'limitation-of-liability', title: 'Limitation of Liability' },
    { id: 'third-party-links', title: 'Third-Party Links' },
    { id: 'modifications-to-service', title: 'Modifications to Service' },
    { id: 'governing-law', title: 'Governing Law' },
    { id: 'restaurant-rights', title: 'Restaurant Rights' },
    { id: 'termination', title: 'Termination' },
    { id: 'contact', title: 'Contact' },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <div className="privacy-policy-page">
      <PrivacyPolicyHeroBanner />
      <div className="privacy-policy-content-wrapper">
        <div className="privacy-policy-sidebar">
          <h3 className="privacy-policy-sidebar-title">Quick Navigation</h3>
          <nav className="privacy-policy-sidebar-nav">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`privacy-policy-sidebar-nav-link ${activeSection === section.id ? 'privacy-policy-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(section.id);
                }}
              >
                {React.createElement(getSectionIcon(section.id), { className: "privacy-policy-nav-icon" })}
                <span>{section.title}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="privacy-policy-main-content">
          <section id="terms-of-use" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <DocumentIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Terms of Use</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>Welcome to KyaKhao, an AI-powered restaurant and dish discovery platform. By accessing or using KyaKhao (the "App" or "Service"), you agree to the following Terms of Use. By accessing or using KyaKhao, you agree to the collection and use of information in accordance with this policy. We are committed to protecting your privacy and ensuring your personal information is handled responsibly.</p>
            </div>
          </section>

          <section id="acceptance-of-terms" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <DatabaseIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Acceptance of Terms</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>By downloading, accessing, or using KyaKhao, you agree to be bound by these Terms. If you do not agree, you may not use the Service.</p>
            </div>
          </section>

          <section id="nature-of-service" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <GearIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Nature of Service</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>KyaKhao provides:</p>
              <ul>
                <li>Restaurant and dish discovery</li>
                <li>AI-generated personalized recommendations</li>
                <li>Aggregated menu information from publicly available sources</li>
                <li>Table reservation features (where available)</li>
              </ul>
              <p>KyaKhao is not a food delivery service and has no responsibility for restaurant food quality, pricing, or availability.</p>
            </div>
          </section>

          <section id="publicly-available-menu" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <GlobeIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Publicly Available Menu Information</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>KyaKhao displays menus based on:</p>
              <ul>
                <li>Public websites</li>
                <li>Foodpanda listings</li>
                <li>Google Maps</li>
                <li>Social media</li>
                <li>User submissions</li>
              </ul>
              <p>Only factual information is used (e.g., dish names, prices, ingredients). Creative descriptions, proprietary images, or copyrighted design elements are not reproduced unless permission is granted.</p>
              <p>Restaurants may request updates, corrections, or removal (see Section 12).</p>
            </div>
          </section>

          <section id="user-account" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <ShieldIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">User Account</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>You must provide accurate information when creating an account. KyaKhao may suspend or terminate accounts for violation of these terms.</p>
            </div>
          </section>

          <section id="ai-recommendations" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <UserCheckIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">AI Recommendations</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>AI-generated suggestions (restaurants, dishes, drinks, pairings) are for discovery purposes only. They may not always be accurate or reflect dietary restrictions unless specified by the user.</p>
            </div>
          </section>

          <section id="user-conduct" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <GearIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">User Conduct</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>You agree not to:</p>
              <ul>
                <li>Use the Service for illegal purposes</li>
                <li>Scrape, reverse-engineer, or copy the KyaKhao database</li>
                <li>Upload harmful or misleading information</li>
                <li>Impersonate restaurants or businesses</li>
              </ul>
            </div>
          </section>

          <section id="intellectual-property" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <GearIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Intellectual Property</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>KyaKhao owns:</p>
              <ul>
                <li>App interface</li>
                <li>Recommendation algorithms</li>
                <li>Logos, branding, trademarks</li>
                <li>Data labeling and AI outputs</li>
              </ul>
              <p>Restaurant names and menu items remain the property of their respective owners.</p>
            </div>
          </section>

          <section id="limitation-of-liability" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <ShieldIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Limitation of Liability</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>KyaKhao is not liable for:</p>
              <ul>
                <li>Incorrect menu details</li>
                <li>Price changes</li>
                <li>Restaurant closures</li>
                <li>Food safety issues</li>
                <li>Reservation errors caused by restaurants</li>
                <li>AI mistakes or omissions</li>
              </ul>
              <p>Users are advised to verify information directly with restaurants.</p>
            </div>
          </section>

          <section id="third-party-links" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <DatabaseIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Third-Party Links</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>KyaKhao may link to restaurant websites, Foodpanda, or booking systems. These third parties have separate terms and policies.</p>
            </div>
          </section>

          <section id="modifications-to-service" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <DatabaseIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Modifications to Service</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>KyaKhao may update or suspend features without prior notice.</p>
            </div>
          </section>

          <section id="governing-law" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <GearIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Governing Law</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>These Terms are governed by the laws of Pakistan. Any disputes shall be resolved in courts of Lahore.</p>
            </div>
          </section>

          <section id="restaurant-rights" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <GlobeIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Restaurant Rights</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>Restaurants may:</p>
              <ul>
                <li>Claim their listing</li>
                <li>Request updates</li>
                <li>Upload official menus and images</li>
                <li>Request removal of photos they own</li>
                <li>Report incorrect information</li>
              </ul>
              <p>KyaKhao will process such requests within 7–14 business days.</p>
            </div>
          </section>

          <section id="termination" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <ShieldIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Termination</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>KyaKhao may suspend or terminate your access for violations of these Terms.</p>
            </div>
          </section>

          <section id="contact" className="privacy-policy-section">
            <div className="privacy-policy-section-header">
              <EnvelopeIcon className="privacy-policy-section-icon" />
              <h2 className="privacy-policy-section-title">Contact Us</h2>
            </div>
            <div className="privacy-policy-section-content">
              <p>If you have any questions about this Privacy Policy or our privacy practices, please contact us:</p>
              <p><strong>Email:</strong> privacy@kyakhao.app</p>
              <p><strong>Phone:</strong> +92 (000) 0000000</p>
              <p><strong>Address:</strong> KyaKhao HQ, Lahore, Pakistan</p>
              <p><strong>Business Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM (PKT)</p>
              <p>We will respond to your inquiry within 30 days of receiving your request.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

