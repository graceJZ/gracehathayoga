import React, { useState } from 'react';
import siteConfig from '../siteConfig';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    message: ''
  });
  const [emailError, setEmailError] = useState('');
  const [sent, setSent] = useState(false);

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
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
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
        <button className="btn btn-ghost" onClick={() => setSent(false)}>Send another</button>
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
      <button type="submit" className="btn btn-sun submit-button">Send message</button>
    </form>
  );
};

export default ContactForm;
