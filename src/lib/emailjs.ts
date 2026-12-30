import emailjs from '@emailjs/browser';

// These IDs are meant to be used in the browser. Never put the EmailJS private key here.
const EMAILJS_SERVICE_ID = 'service_o30x3co';
const EMAILJS_TEMPLATE_ID = 'template_cfc49ah';
const EMAILJS_PUBLIC_KEY = 'hq_qiRVRKZNwkliu0';

export type ContactFormData = {
  fullName: string;
  companyName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  service: string;
  budget: string;
  projectDetails: string;
};

/** Each key in templateParams is available in the EmailJS template as {{key}}. */
export const sendContactEmail = (data: ContactFormData) => {
  const company = data.companyName.trim() || 'Not provided';
  const phone = `${data.countryCode} ${data.phoneNumber}`;

  // EmailJS's default template only shows name, email and message,
  // so message carries every field to make sure no lead details are lost.
  const message = [
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${phone}`,
    `Company: ${company}`,
    `Service: ${data.service}`,
    `Budget: ${data.budget}`,
    '',
    'Message:',
    data.projectDetails,
  ].join('\n');

  const templateParams = {
    title: `New inquiry: ${data.service}`,
    name: data.fullName,
    email: data.email,
    reply_to: data.email,
    phone,
    company,
    service: data.service,
    budget: data.budget,
    project_details: data.projectDetails,
    message,
    time: new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dubai' }),
  };

  return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
    publicKey: EMAILJS_PUBLIC_KEY,
  });
};
