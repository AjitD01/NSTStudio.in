import React from 'react';
import { navigate, type Route } from '../state/router';
import { WHATSAPP_DISPLAY, whatsappLink } from '../state/contact';

const STUDIO_PHONE = '+91 86511 78652';

const PAGE_LINKS: { label: string; route: Route; sectionId?: string }[] = [
  { label: 'About', route: 'about' },
  { label: 'Service', route: 'home', sectionId: 'services-section' },
  { label: 'Projects', route: 'home', sectionId: 'projects-section' },
  { label: 'Blog', route: 'blog' },
  { label: 'FAQ', route: 'home', sectionId: 'faq-section' },
  { label: 'Contact', route: 'home', sectionId: 'contact-section' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/nststudio.in/' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1HAfkeHAq5/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/nststudio/' },
  { label: 'Behance', href: 'https://www.behance.net/nststudio1' },
];

/** Large logo block + "Hello / Namastey" sign-off — shown on the home page above the footer. */
export const SignOff: React.FC = () => (
  <>
    <section className="logo-block" aria-label="NST Studio">
      <span className="cross cross--logo" aria-hidden="true" />
      <img src="/proto/logo-dark.png" alt="NST Studio" loading="lazy" decoding="async" data-reveal />
    </section>

    <section className="hello">
      <p className="hello__text" data-reveal>
        Some of the Best
        <br />
        Stories Begin with
        <br />
        a Simple <span className="red">Hello</span> / <span className="red">Namastey</span>
      </p>
      <a className="hello__email" href={whatsappLink()} target="_blank" rel="noreferrer" data-reveal style={{ transitionDelay: '450ms' }}>WhatsApp {WHATSAPP_DISPLAY}</a>
    </section>
  </>
);

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer__top" data-reveal>
        <button className="footer__logo" onClick={() => navigate('home')} aria-label="NST Studio home">
          <img src="/proto/logo-light.png" alt="NST Studio" />
        </button>

        <div className="footer__news">
          <h2 className="footer__heading">Stay<br />connected</h2>
          <p className="footer__muted">Message us on WhatsApp and tell us your story.</p>
          <a className="footer__wa" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>

        <nav className="footer__links" aria-label="Footer">
          <ul>
            {PAGE_LINKS.map((link) => (
              <li key={link.label}>
                <button onClick={() => navigate(link.route, link.sectionId)}>{link.label}</button>
              </li>
            ))}
          </ul>
          <ul>
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__bottom" data-reveal>
        <div className="footer__contact">
          <a href={`tel:${STUDIO_PHONE.replace(/\s/g, '')}`}>{STUDIO_PHONE}</a>
          <a className="footer__mail" href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a>
          <span className="footer__muted">Pune &amp; Mumbai, Maharashtra, India</span>
        </div>
        <p className="footer__about">
          With NST, your brand gets more than just a design. We uncover the story behind it and
          build experiences that resonate with your customers and drive meaningful engagement.
        </p>
        <p className="footer__copy">© {new Date().getFullYear()} NST Studio · Nikunj Storytelling Studio</p>
      </div>
    </footer>
  );
};
