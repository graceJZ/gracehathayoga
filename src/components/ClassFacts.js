import React from 'react';
import { FiCalendar, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

// Session times, address, contact and fee for one class (used on the class and registration pages).
const ClassFacts = ({ classInfo }) => {
  const { sessions, street_1, street_2, city, state, zipcode, fee, phone, email } = classInfo;
  const googleMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(street_1 + ' ' + city + ' ' + state + ' ' + zipcode)}`;

  return (
    <>
      <ul className="detail-facts">
        <li>
          <FiCalendar />
          <span>
            {sessions.split('\n').map((line, index) => (
              <React.Fragment key={index}>{line}<br /></React.Fragment>
            ))}
          </span>
        </li>
        <li>
          <FiMapPin />
          <a href={googleMapLink} target="_blank" rel="noopener noreferrer">
            {street_1 && <div>{street_1}</div>}
            {street_2 && <div>{street_2}</div>}
            <div>{[city, state, zipcode].filter(Boolean).join(', ')}</div>
          </a>
        </li>
        <li><FiPhone /> <a href={`tel:${phone}`}>{phone}</a></li>
        <li><FiMail /> <a href={`mailto:${email}`}>{email}</a></li>
      </ul>
      <p className="detail-fee">${fee}</p>
    </>
  );
};

export default ClassFacts;
