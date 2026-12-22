import React, { useRef, useState } from 'react';
import siteConfig from '../siteConfig';
import './ContactForm.css';

// People take longer than this to write a message; bots usually don't.
const MIN_FILL_MS = 3000;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    message: ''
  });
  const [emailError, setEmailError] = useState('');
  const [sent, setSent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const shownAt = useRef(Date.now());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email address.');
      return false;
    }
    setEmailError('');
    return true;
  };

  const resetForm = () => {
    setFormData({ email: '', phone: '', message: '' });
    setEmailError('');
    setHoneypot('');
  };

  const sendAnother = () => {
    shownAt.current = Date.now();
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      return;
    }

    // Drop likely spam, but show the usual thank-you so bots learn nothing.
    if (honeypot || Date.now() - shownAt.current < MIN_FILL_MS) {
      resetForm();
      setSent(true);
      return;
    }

    const { url, entries } = siteConfig.forms.contact;
    const data = new FormData();
    data.append(entries.email, formData.email);
    data.append(entries.phone, formData.phone);
    data.append(entries.message, formData.message);

    fetch(url, {
      method: 'POST',
      body: data,
      mode: 'no-cors'
    })
      .then(() => {
        resetForm();
        setSent(true);
      })
      .catch((error) => {
        console.error('Error submitting form:', error);
      });
  };

  if (sent) {
    return (
      <div className="form-sent">
        <h3>Thank you</h3>
        <p className="form-note">Your message is on its way. We will get back to you soon.</p>
        <button className="btn btn-ghost" onClick={sendAnother}>Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="custom-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="contact-email">Email</label>
          <input
            type="email"
            id="contact-email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
          {emailError && <p className="error">{emailError}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="contact-phone">Phone (optional)</label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
          />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="6"
          required
        ></textarea>
      </div>
      {/* Honeypot: hidden from people, so only bots fill it in. */}
      <div className="contact-extra" aria-hidden="true">
        <label htmlFor="contact-extra">Leave this field empty</label>
        <input
          type="text"
          id="contact-extra"
          name="contact_extra"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <button type="submit" className="btn btn-sun submit-button">Send message</button>
    </form>
  );
};

export default ContactForm;
