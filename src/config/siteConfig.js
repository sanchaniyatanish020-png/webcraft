export const siteConfig = {
  brandName: 'WEBCRAFT',
  tagline: 'DESIGN. DEVELOP. GROW.',
  description:
    'WEBCRAFT is a creative web development agency focused on building modern, functional, and visually engaging digital experiences.',
  contact: {
    email: 'thewebcraft30@gmail.com',
    whatsappNumber: '+918758449857',
    whatsappMessage: 'Hello WEBCRAFT! I would like to discuss a new web project.',
    instagramUrl: 'https://www.instagram.com/thewebcraft30/',
    linkedinUrl: 'https://linkedin.com/company/webcraft-agency',
    githubUrl: 'https://github.com/webcraft-agency',
    location: 'Available Worldwide • Remote-First Agency',
  },
  budgetRanges: [
    'Under ₹15,000',
    '₹15,000 – ₹35,000',
    '₹35,000 – ₹75,000',
    '₹75,000 – ₹1,50,000',
    '₹1,50,000+',
  ],
};

export const getWhatsAppUrl = (customMessage) => {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(customMessage || siteConfig.contact.whatsappMessage);
  return `https://wa.me/${digits}?text=${text}`;
};

export const buildInquiryWhatsAppUrl = (formData) => {
  const message = [
    'Hello WEBCRAFT! New Project Inquiry:',
    `Name: ${formData.fullName}`,
    `Email: ${formData.email}`,
    `Phone: ${formData.phone}`,
    `Service: ${formData.serviceRequired}`,
    `Budget: ${formData.projectBudget}`,
    `Details: ${formData.projectDescription}`,
  ].join('\n');

  return getWhatsAppUrl(message);
};
