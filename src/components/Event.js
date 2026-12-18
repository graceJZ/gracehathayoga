import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import disclaimerText from './disclaimerText';
import TextLines from './TextLines';
import siteConfig from '../siteConfig';
import './Detail.css';

const emptyForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    otherGuests: '',
    waiver: '',
    guidelines: '',
    RSVP: '',
};

const Event = () => {
    const [formData, setFormData] = useState(emptyForm);
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [sent, setSent] = useState(false);
    const [eventInfo, setEventInfo] = useState(undefined);
    const { event_id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/event.json');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setEventInfo(data.find(evt => evt.event_id === event_id) || null);
            } catch (error) {
                console.error('Error fetching event:', error);
                setEventInfo(null);
            }
        };

        fetchData();
    }, [event_id]);

    if (eventInfo === undefined) {
        return <div className="page-state">Loading…</div>;
    }
    if (eventInfo === null) {
        return <div className="page-state">We couldn't find that event.</div>;
    }

    const { name, date, description, guidelines, prerequisites } = eventInfo;
    const DateHeader = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(date));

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
        if (!isEmailValid || !isPhoneValid) {
            return;
        }

        const { url, entries } = siteConfig.forms.event;
        const data = new FormData();
        data.append(entries.eventId, event_id);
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
                setFormData(emptyForm);
                setSent(true);
            })
            .catch((error) => {
                console.error('Error submitting form:', error);
            });
    };

    return (
        <article className="event-class">
            <header className="page-header">
                <span className="eyebrow">{DateHeader}</span>
                <h1>{name}</h1>
            </header>

            <div className="detail-grid wide-aside wrap">
                <div className="detail-main prose">
                    <h2>About this event</h2>
                    <TextLines text={description} />
                    <h2>Guidelines</h2>
                    <TextLines text={guidelines} />
                    {prerequisites && (
                        <>
                            <h2>Prerequisites</h2>
                            <TextLines text={prerequisites} />
                        </>
                    )}
                </div>

                <div className="form-card">
                    <h2>RSVP</h2>
                    {sent ? (
                        <p className="form-note">Thank you for your RSVP!</p>
                    ) : (
                        <form onSubmit={handleSubmit} className="custom-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="firstName">First name</label>
                                    <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="lastName">Last name</label>
                                    <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" required />
                                    {emailError && <p className="error">{emailError}</p>}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone</label>
                                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" required />
                                    {phoneError && <p className="error">{phoneError}</p>}
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="otherGuests">Names of other guests you're bringing</label>
                                <input type="text" id="otherGuests" name="otherGuests" value={formData.otherGuests} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label htmlFor="disclaimer">Disclaimer; liability waiver; release; arbitration</label>
                                <textarea id="disclaimer" value={disclaimerText} rows="8" readOnly />
                            </div>
                            <div className="form-group inline-group">
                                <input type="checkbox" id="waiver" name="waiver" checked={formData.waiver === 'Yes'} onChange={handleChange} required />
                                <label htmlFor="waiver">I have read and agree with the disclaimer.</label>
                            </div>
                            <div className="form-group inline-group">
                                <input type="checkbox" id="guidelines" name="guidelines" checked={formData.guidelines === 'Yes'} onChange={handleChange} required />
                                <label htmlFor="guidelines">I have read and agree with the guidelines and prerequisites.</label>
                            </div>

                            <fieldset className="form-group yes-no">
                                <label>Will you attend?</label>
                                <div className="inline-group">
                                    <input type="radio" id="RSVPYes" name="RSVP" value="Yes" checked={formData.RSVP === 'Yes'} onChange={handleChange} required />
                                    <label htmlFor="RSVPYes">Yes, I plan to attend</label>
                                </div>
                                <div className="inline-group">
                                    <input type="radio" id="RSVPNo" name="RSVP" value="No" checked={formData.RSVP === 'No'} onChange={handleChange} required />
                                    <label htmlFor="RSVPNo">I'm interested, but can't attend this time</label>
                                </div>
                            </fieldset>

                            <button type="submit" className="btn btn-sun submit-button">Send RSVP</button>
                        </form>
                    )}
                </div>
            </div>
        </article>
    );
};

export default Event;
