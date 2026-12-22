
export const site = {
  // Business Information
  owner: "G. Prahalad",
  business: "Susheen Techno Power Systems",
  tagline: "House of Power Devices",

  // Contact Information
  address:
    "12-1-508/39, Laxmi Nagar, North Lallaguda, Secunderabad, 500017, TS, India",

  Mobile1: "+91 9701803035",
  Mobile2: "+91 9347060861",

  // WhatsApp Number
  whatsapp: "919701803035",

  // Email Addresses
  emails: [
    "susheentech@live.com",
    "susheentech@gmail.com",
  ],

  // Website
  website: "susheentech.com",

  // Product Categories
  categories: [
    "On-Line UPS",
    "Off-Line UPS",
    "Home UPS",
    "Batteries",
    "Inverters",
    "Solar Inverters",
    "Stabilizers",
  ],
};

// Navigation Links
export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Products", path: "/products" },
  { label: "Services", path: "/services" },
  { label: "Blogs", path: "/blogs" },
  { label: "Contact", path: "/contact" },
];

// WhatsApp Helper
export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
};

// Phone Helper
export const getPhoneLink = (phone: string) => {
  return `tel:${phone.replace(/\s/g, "")}`;
};

// Email Helper
export const getEmailLink = (email: string) => {
  return `mailto:${email}`;
};
