// Brand, contact and form settings for Grace Hatha Yoga.
// Change these here instead of inside the components.

const siteConfig = {
  name: 'Grace Hatha Yoga',
  tagline: 'Classical hatha yoga, rooted in tradition',
  location: 'Pittsburgh, Pennsylvania, USA',

  contact: {
    phone: '+1 412-862-5007',
    email: 'info@gracehathayoga.com',
    instagram: '', // e.g. '@grace.hatha.yoga'; left empty, it is not shown
    facebook: '',  // e.g. '@gracehathayoga'; left empty, it is not shown
  },

  // Google Forms that receive submissions.
  // TODO: these still point to the Hello Grace Yoga forms. Create forms for
  // Grace Hatha Yoga and replace the URLs and entry ids.
  forms: {
    contact: {
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSdxNSQnd8dOE1YJ3gOndRaBinKHlIA-AX2Ybut1WW5t3mi_Vw/formResponse',
      entries: {
        email: 'entry.1056457430',
        phone: 'entry.101555147',
        message: 'entry.1618178446',
      },
    },
    registration: {
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSeSCuVRj-7OJOA9XByWEdG6IQc6uhr7-7488QeG7-mrchyqeg/formResponse',
      entries: {
        classId: 'entry.947421956',
        firstName: 'entry.1968033008',
        lastName: 'entry.724836611',
        email: 'entry.1887235951',
        phone: 'entry.695587170',
        birthYear: 'entry.672458910',
        zipCode: 'entry.801788652',
        physicalCondition: 'entry.499192358',
        physicalConditionDetails: 'entry.582173075',
        mentalCondition: 'entry.1168889563',
        mentalConditionDetails: 'entry.1244635542',
        familyHistory: 'entry.2015640313',
        waiver: 'entry.469948123',
        guidelines: 'entry.951181303',
        cancellationPolicy: 'entry.1145256917',
      },
    },
    event: {
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSc1RBXGOU57ea7F-wd0GjlRal3onruFYpxLBDsy6KIukQHXMQ/formResponse',
      entries: {
        eventId: 'entry.2030439280',
        firstName: 'entry.559352220',
        lastName: 'entry.1591623156',
        email: 'entry.293863213',
        phone: 'entry.1179695408',
        otherGuests: 'entry.924523986',
        waiver: 'entry.494056872',
        guidelines: 'entry.1313926931',
        RSVP: 'entry.1446042095',
      },
    },
  },

  // Each class in class.json names its Stripe payment link in payment_link_id.
  stripeBookUrl: 'https://book.stripe.com/',

  // Teacher credential logos shown in the footer.
  credentials: [
    { src: 'https://raw.githubusercontent.com/graceJZ/hellograceimages/main/Sadhguru_Logo_Full_Black.png', alt: 'Sadhguru logo' },
    { src: 'https://raw.githubusercontent.com/graceJZ/hellograceimages/main/Hatha_Logo_Full_Black.png', alt: 'Isha Hatha Yoga logo' },
  ],
};

export default siteConfig;
