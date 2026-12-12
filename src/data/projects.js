/**
 * Editable Portfolio Data
 * Add new project objects to this array to display them in the Selected Work section.
 * Keep descriptions and metadata factual; avoid fabricated metrics or fake screenshots.
 */
export const projects = [
  {
    id: 'parkpro',
    title: 'ParkPro',
    category: 'Custom Web Application',
    shortDescription:
      'A smart parking management and digital reservation platform designed for seamless urban mobility and effortless mobile booking.',
    fullDescription:
      'ParkPro streamlines parking discovery, slot availability tracking, and digital reservations through a mobile-first interface built for drivers and facility operators.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: '#contact',
    hasExternalLiveUrl: false,
    previewTheme: {
      accent: '#FF6B2C',
      badge: 'Mobility & Booking UI',
      uiLabel: 'PARKPRO // SMART PARKING',
      highlights: ['Real-time slot status view', 'One-thumb mobile booking flow', 'Operator management dashboard'],
    },
    scope: [
      'Mobile-first booking interface',
      'Full-stack MERN API architecture',
      'Interactive availability & reservation flow',
    ],
  },
  {
    id: 'nehvisa-holidays',
    title: 'Nehvisa Holidays',
    category: 'Business & Travel Platform',
    shortDescription:
      'A modern travel and holiday showcase platform crafted to inspire travelers with curated itineraries and effortless inquiry flows.',
    fullDescription:
      'Nehvisa Holidays presents curated travel packages, destination highlights, and a frictionless trip-planning inquiry experience tailored for mobile and desktop travelers.',
    techStack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express.js'],
    liveUrl: '#contact',
    hasExternalLiveUrl: false,
    previewTheme: {
      accent: '#FF6B2C',
      badge: 'Travel & Hospitality',
      uiLabel: 'NEHVISA HOLIDAYS // CURATED TRAVEL',
      highlights: ['Destination & package showcase', 'Mobile-optimized itinerary cards', 'Direct trip inquiry integration'],
    },
    scope: [
      'Brand-aligned visual identity & UI',
      'Responsive package discovery layout',
      'Lead-focused travel inquiry system',
    ],
  },
];
