import React, { useEffect, useState } from 'react';
import { HashLink } from 'react-router-hash-link';
import { FiMapPin } from 'react-icons/fi';
import './FutureClass.css';

const FutureClass = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetch('/class.json')
      .then(response => response.json())
      .then(data => {
        const currentDate = new Date();
        const futureClasses = data
          .filter(cls => new Date(cls.start_date) > currentDate)
          .sort((a, b) => new Date(a.start_date) - new Date(b.start_date));
        setClasses(futureClasses);
      })
      .catch(error => console.error('Error fetching the classes:', error));
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  };

  return (
    <section id="future-class" className="section class-offerings">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Calendar</span>
          <h2>Upcoming Classes</h2>
        </div>

        {classes.length === 0 ? (
          <div className="class-empty">
            <p>New class dates are on their way.</p>
            <HashLink smooth to="/#contact" className="link-arrow">Ask to be notified</HashLink>
          </div>
        ) : (
          <ul className="class-list">
            {classes.map(cls => {
              const start = new Date(cls.start_date);
              return (
                <li key={cls.class_id} className="class-row">
                  <div className="class-date-block">
                    <span className="class-day">{start.getDate()}</span>
                    <span className="class-month">{start.toLocaleDateString('en-US', { month: 'short' })}</span>
                  </div>
                  <div className="class-summary">
                    <h3>{cls.name}</h3>
                    <p>
                      {formatDate(cls.start_date)}
                      {formatDate(cls.start_date) !== formatDate(cls.end_date) && ` – ${formatDate(cls.end_date)}`}
                      <span className="class-sep">·</span>
                      <FiMapPin className="icon" /> {cls.city}, {cls.state}
                    </p>
                  </div>
                  <div className="class-buttons">
                    <a href={`/#/class/${cls.class_id}`} className="link-arrow">Details</a>
                    <a href={`/#/register/${cls.class_id}`} className="btn btn-sun">Register</a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};

export default FutureClass;
