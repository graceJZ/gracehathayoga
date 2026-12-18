import React from 'react';
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiFacebook } from 'react-icons/fi';
import ContactForm from './ContactForm';
import siteConfig from '../siteConfig';
import './Contact.css';

const Contact = () => {
  const { contact, location } = siteConfig;

  return (
    <section id="contact" className="section contact-us">
      <div className="contact-container wrap">
        <div className="contact-info">
          <span className="eyebrow">Get in touch</span>
          <h2>Begin your practice</h2>
          <p>Questions about a class, a private session, or where to start? Send a note and Anusha will get back to you.</p>
          <ul className="contact-list">
            <li><FiPhone /> <a href={`tel:${contact.phone}`}>{contact.phone}</a></li>
            <li><FiMail /> <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><FiMapPin /> {location}</li>
            {contact.instagram && <li><FiInstagram /> {contact.instagram}</li>}
            {contact.facebook && <li><FiFacebook /> {contact.facebook}</li>}
          </ul>
        </div>
        <div className="contact-form">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
