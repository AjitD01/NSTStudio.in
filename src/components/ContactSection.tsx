import React, { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../hooks/useInView';
import { LandText } from './LandText';
import { whatsappLink } from '../state/contact';

// Storyteller poses cycled beside the heading ("Character pose animation").
const POSES = ['/nst/character/ch1.png', '/nst/character/ch2.png', '/nst/character/ch3.png', '/nst/character/ch4.png'];

export const ContactSection: React.FC = () => {
  const [pose, setPose] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', about: '' });

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = setInterval(() => setPose((p) => (p + 1) % POSES.length), 1600);
    return () => clearInterval(id);
  }, []);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  // No backend: open WhatsApp with the enquiry typed in, addressed to the studio. The visitor presses send there.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello NST Studio,\n\nName: ${form.name}\nWhatsapp: ${form.whatsapp}\nEmail: ${form.email}\n\n${form.about}`;
    // a real link click: window.open with noopener can leave a blank page on the way to WhatsApp
    const link = Object.assign(document.createElement('a'), {
      href: whatsappLink(text),
      target: '_blank',
      rel: 'noopener noreferrer',
    });
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section id="contact-section" className="contact">
      <div className="contact__head">
        <h2 className="heading-xl contact__title land-heading" data-reveal>
          <LandText text="Begin your Story" />
          <span className="red-dot land__dot">.</span>
        </h2>
        <div className="contact__pose" aria-hidden="true">
          {POSES.map((src, i) => (
            <img key={src} src={src} alt="" className={i === pose ? 'is-active' : ''} />
          ))}
        </div>
      </div>

      <form className="contact__card" onSubmit={handleSubmit} data-reveal>
        <div className="contact__fields">
          <label className="field">
            <span>Name</span>
            <input type="text" name="name" placeholder="Name*" autoComplete="name" maxLength={120} required value={form.name} onChange={update('name')} />
          </label>
          <label className="field">
            <span>Whatsapp</span>
            <input type="tel" name="whatsapp" placeholder="Whatsapp*" autoComplete="tel" maxLength={20} pattern="[0-9+\(\)\s\-]{6,20}" title="Phone number, 6 to 20 digits" required value={form.whatsapp} onChange={update('whatsapp')} />
          </label>
          <label className="field">
            <span>Email</span>
            <input type="email" name="email" placeholder="Email*" autoComplete="email" maxLength={160} required value={form.email} onChange={update('email')} />
          </label>
        </div>
        <div className="contact__message">
          <textarea name="about" aria-label="Your message" placeholder="your message" maxLength={2000} required value={form.about} onChange={update('about')} />
          <button type="submit" className="contact__submit">Send a message</button>
        </div>
      </form>
    </section>
  );
};
