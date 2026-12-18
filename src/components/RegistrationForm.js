import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import disclaimerText from './disclaimerText';
import ClassFacts from './ClassFacts';
import siteConfig from '../siteConfig';
import './Detail.css';

const RegistrationForm = () => {

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    birthYear: '',
    zipCode: '',
    physicalCondition: '',
    physicalConditionDetails: '',
    mentalCondition: '',
    mentalConditionDetails: '',
    familyHistory: '',
    waiver: '',
    cancellationPolicy: '',
    guidelines: '',
  });

  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [birthYearError, setBirthYearError] = useState('');
  const [zipCodeError, setZipCodeError] = useState('');

  const [classInfo, setClassInfo] = useState(undefined);
  const { class_id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/class.json');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setClassInfo(data.find(cls => cls.class_id === class_id) || null);
      } catch (error) {
        console.error('Error fetching class:', error);
        setClassInfo(null);
      }
    };

    fetchData();
  }, [class_id]);

  if (classInfo === undefined) {
    return <div className="page-state">Loading…</div>;
  }
  if (classInfo === null) {
    return <div className="page-state">We couldn't find that class.</div>;
  }

  const { name, payment_link_id } = classInfo;
  const classGuidlineLink = `/#/class/${class_id}`;
  const cancellationLink = `/#/cancellation`;

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email address.');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
    if (!phoneRegex.test(phone)) {
      setPhoneError('Please enter a valid 10-digit phone number.');
      return false;
    }
    setPhoneError('');
    return true;
  };

  const validateBirthYear = (birthYear) => {
    const currentYear = new Date().getFullYear();
    if (birthYear < 1900 || birthYear > currentYear) {
      setBirthYearError(`Please enter a valid year between 1900 and ${currentYear}.`);
      return false;
    }
    setBirthYearError('');
    return true;
  };

  const validateZipCode = (zipCode) => {
    const usZipCodeRegex = /^\d{5}(-\d{4})?$/;
    const canadaZipCodeRegex = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
    if (!usZipCodeRegex.test(zipCode) && !canadaZipCodeRegex.test(zipCode)) {
      setZipCodeError('Please enter a valid US or Canadian zipcode.');
      return false;
    }
    setZipCodeError('');
    return true;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (checked ? 'Yes' : '') : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isEmailValid = validateEmail(formData.email);
    const isPhoneValid = validatePhone(formData.phone);
    const isBirthYearValid = validateBirthYear(formData.birthYear);
    const isZipCodeValid = validateZipCode(formData.zipCode);

    if (!isEmailValid || !isPhoneValid || !isBirthYearValid || !isZipCodeValid) {
      return;
    }

    const { url, entries } = siteConfig.forms.registration;
    const data = new FormData();
    data.append(entries.classId, class_id);
    Object.keys(formData).forEach(key => {
      if (entries[key]) {
        data.append(entries[key], formData[key]);
      }
    });

    fetch(url, {
      method: 'POST',
      body: data,
      mode: 'no-cors'
    })
      .then(() => {
        window.location.href = `${siteConfig.stripeBookUrl}${payment_link_id}?prefilled_email=${encodeURIComponent(formData.email)}`;
      })
      .catch((error) => {
        console.error('Error submitting form:', error);
      });
  };

  const yesNo = (field, label) => (
    <fieldset className="form-group yes-no">
      <label>{label}</label>
      <div className="yes-no-options">
        {['Yes', 'No'].map(option => (
          <div className="inline-group" key={option}>
            <input
              type="radio"
              id={`${field}${option}`}
              name={field}
              value={option}
              checked={formData[field] === option}
              onChange={handleChange}
              required
            />
            <label htmlFor={`${field}${option}`}>{option}</label>
          </div>
        ))}
      </div>
    </fieldset>
  );

  return (
    <article className="class-registration">
      <header className="page-header">
        <span className="eyebrow">Registration</span>
        <h1>{name}</h1>
      </header>

      <div className="detail-grid wrap">
        <div className="form-card">
          <form onSubmit={handleSubmit} className="custom-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First name</label>
                <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} autoComplete="given-name" required />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last name</label>
                <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} autoComplete="family-name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" />
                {emailError && <p className="error">{emailError}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" />
                {phoneError && <p className="error">{phoneError}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="birthYear">Year of birth</label>
                <input type="number" id="birthYear" name="birthYear" value={formData.birthYear} onChange={handleChange} required />
                {birthYearError && <p className="error">{birthYearError}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="zipCode">Zipcode</label>
                <input type="text" id="zipCode" name="zipCode" value={formData.zipCode} onChange={handleChange} autoComplete="postal-code" required />
                {zipCodeError && <p className="error">{zipCodeError}</p>}
              </div>
            </div>

            {yesNo('physicalCondition', 'Do you have any physical condition(s) that may limit your participation in the class?')}
            {formData.physicalCondition === 'Yes' && (
              <div className="form-group">
                <label htmlFor="physicalConditionDetails">If yes, please provide details.</label>
                <textarea name="physicalConditionDetails" id="physicalConditionDetails" value={formData.physicalConditionDetails} onChange={handleChange} rows="4" required />
              </div>
            )}

            {yesNo('mentalCondition', 'Do you have any mental condition(s) that may limit your participation in the class?')}
            {formData.mentalCondition === 'Yes' && (
              <div className="form-group">
                <label htmlFor="mentalConditionDetails">If yes, please provide details.</label>
                <textarea name="mentalConditionDetails" id="mentalConditionDetails" value={formData.mentalConditionDetails} onChange={handleChange} rows="4" required />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="familyHistory">Is there any family history of physical or mental ailments that we should be aware of?</label>
              <textarea name="familyHistory" id="familyHistory" value={formData.familyHistory} onChange={handleChange} rows="4" />
            </div>

            <div className="form-group">
              <label htmlFor="disclaimer">Disclaimer; liability waiver; release; arbitration</label>
              <textarea id="disclaimer" value={disclaimerText} rows="10" readOnly />
            </div>

            <div className="form-group inline-group">
              <input type="checkbox" id="waiver" name="waiver" checked={formData.waiver === 'Yes'} onChange={handleChange} required />
              <label htmlFor="waiver">I have read and agree with the disclaimer.</label>
            </div>
            <div className="form-group inline-group">
              <input type="checkbox" id="guidelines" name="guidelines" checked={formData.guidelines === 'Yes'} onChange={handleChange} required />
              <label htmlFor="guidelines">
                I have read and agree with the <a href={classGuidlineLink} target="_blank" rel="noopener noreferrer">class registration guidelines</a>.
              </label>
            </div>
            <div className="form-group inline-group">
              <input type="checkbox" id="cancellationPolicy" name="cancellationPolicy" checked={formData.cancellationPolicy === 'Yes'} onChange={handleChange} required />
              <label htmlFor="cancellationPolicy">
                I have read and agree with the <a href={cancellationLink} target="_blank" rel="noopener noreferrer">cancellation policy</a>.
              </label>
            </div>

            <p className="form-note">Select Book to continue to our secure Stripe payment page.</p>
            <button type="submit" className="btn btn-sun submit-button">Book</button>
          </form>
        </div>

        <aside className="detail-card">
          <span className="eyebrow">Your class</span>
          <h2>{name}</h2>
          <ClassFacts classInfo={classInfo} />
        </aside>
      </div>
    </article>
  );
};

export default RegistrationForm;
