// All site copy and contact details live here so they can be edited in one place.
// Text is carried over from labtracemedicals.com with the brand name changed to FenoMed.

import slide1 from "../../assets/pictures/slide/slide-1.jpg";
import slide2 from "../../assets/pictures/slide/slide-2.jpg";
import slide3 from "../../assets/pictures/slide/slide-3.jpg";
import about from "../../assets/pictures/gallery/gallery-19.jpg";
import p1 from "../../assets/pictures/products/product-1.jpg";
import p2 from "../../assets/pictures/products/product-2.jpg";
import p3 from "../../assets/pictures/products/product-3.jpg";
import p4 from "../../assets/pictures/products/product-4.jpg";
import p5 from "../../assets/pictures/products/product-5.jpg";
import p6 from "../../assets/pictures/products/product-6.jpg";
import p7 from "../../assets/pictures/products/product-7.jpg";
import p8 from "../../assets/pictures/products/product-8.jpg";
import g1 from "../../assets/pictures/gallery/gallery-1.jpg";
import g2 from "../../assets/pictures/gallery/gallery-2.jpg";
import g5 from "../../assets/pictures/gallery/gallery-5.jpg";
import g7 from "../../assets/pictures/gallery/gallery-7.jpg";
import g8 from "../../assets/pictures/gallery/gallery-8.jpg";
import g9 from "../../assets/pictures/gallery/gallery-9.jpg";
import g10 from "../../assets/pictures/gallery/gallery-10.jpg";
import g11 from "../../assets/pictures/gallery/gallery-11.jpg";
import g12 from "../../assets/pictures/gallery/gallery-12.jpg";
import g13 from "../../assets/pictures/gallery/gallery-13.jpg";
import g14 from "../../assets/pictures/gallery/gallery-14.jpg";
import g15 from "../../assets/pictures/gallery/gallery-15.jpg";
import g16 from "../../assets/pictures/gallery/gallery-16.jpg";
import g20 from "../../assets/pictures/gallery/gallery-20.jpg";
import g21 from "../../assets/pictures/gallery/gallery-21.jpg";

export const company = {
  name: "FenoMed",
  fullName: "FenoMed Medical Equipment Importer",
  hours: "Monday - Saturday, 8AM to 10PM",
  phone: "+251 91124 5958",
  phoneHref: "tel:+251911245958",
  emails: ["labtrace@labtracemedicals.com", "nahulilo@yahoo.com"],
  address: "Gerji Mebrat Hayl, Near to Mulmul Bakery",
  city: "Addis Ababa",
  // Mulmul Bakery, Gerji (Anbessa Garage–Jackros road), per OpenStreetMap.
  map: { lat: 9.0042715, lng: 38.8109691 },
  social: {
    x: "https://x.com/Labtracemedical",
    linkedin: "https://www.linkedin.com/in/girum-atnafu-bb515a235/",
  },
};

export const seo = {
  title: "FenoMed Medical Equipment Importer",
  description:
    "Leading importer of medical equipment and supplies, delivering innovative healthcare solutions with a focus on quality and customer satisfaction in Ethiopia.",
  keywords: [
    "Ethiopia medical distributor",
    "Ethiopia medical importer",
    "FenoMed medical equipment",
    "FenoMed distributor",
    "FenoMed importer",
    "medical supplies Ethiopia",
    "healthcare solutions Ethiopia",
    "medical equipment Ethiopia",
    "Invitro diagnostics Ethiopia",
    "laboratory equipment Ethiopia",
    "medical consumables Ethiopia",
    "patient monitoring devices Ethiopia",
    "ophthalmic equipment Ethiopia",
    "dental equipment Ethiopia",
    "surgical materials Ethiopia",
    "medical equipment installation Ethiopia",
    "medical technology Ethiopia",
    "healthcare products Ethiopia",
    "diagnostic equipment Ethiopia",
    "medical distribution services Ethiopia",
    "medical import services Ethiopia",
    "medical device distributor Ethiopia",
    "medical supplies distributor Ethiopia",
    "quality healthcare Ethiopia",
    "innovative medical solutions Ethiopia",
    "healthcare equipment importer Ethiopia",
    "medical equipment solutions Ethiopia",
    "Medical equipment importer",
    "Healthcare solutions",
    "Medical supplies distributor",
    "Invitro diagnostics",
    "Laboratory equipment",
    "Medical consumables",
    "Patient monitoring devices",
    "Ophthalmic and dental equipment",
    "Surgical materials",
    "Medical equipment installation",
    "Healthcare technology",
    "Quality healthcare products",
    "Medical diagnostics",
    "Aftersales service",
    "Innovative medical solutions",
  ],
};

export const nav = [
  { label: "Home", href: "#hero", id: "hero" },
  { label: "About", href: "#about", id: "about" },
  { label: "Products", href: "#product", id: "product" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const productCategories = [
  "Medical Laboratory Equipment and Reagents",
  "Medical supplies",
  "Medical Equipment",
  "Ophthalmic and dental diagnostic materials",
  "Surgical Materials",
];

export const heroSlides = [
  {
    title: "Welcome to",
    highlight: "FenoMed",
    text: "Your trusted partner for high-quality medical equipment and supplies. Discover our range of innovative solutions designed to enhance healthcare delivery and patient care.",
    cta: "Read More",
    image: slide1,
    alt: "CT scanner",
  },
  {
    title: "Innovative Medical Solutions",
    text: "Explore our extensive selection of advanced diagnostic tools and medical supplies, designed to meet the evolving needs of healthcare providers.",
    cta: "Discover More",
    image: slide2,
    alt: "Open MRI system",
  },
  {
    title: "Committed to Quality",
    text: "At FenoMed, we are dedicated to providing top-quality products and exceptional service to ensure the best outcomes for healthcare professionals and patients alike.",
    cta: "Get Started",
    image: slide3,
    alt: "CT scanner",
  },
];

export const services = [
  {
    icon: "heart",
    title: "Advanced Diagnostics",
    text: "Offering cutting-edge diagnostic tools for accurate and timely results to support better patient care.",
  },
  {
    icon: "thermometer",
    title: "Comprehensive Medical Supplies",
    text: "Supplying a wide range of essential medical supplies to ensure that healthcare providers have what they need.",
  },
  {
    icon: "pills",
    title: "Patient Monitoring Systems",
    text: "Providing advanced monitoring systems to track and manage patient health effectively.",
  },
  {
    icon: "dna",
    title: "Laboratory Equipment",
    text: "Equipping laboratories with high-quality instruments and reagents for precise scientific analysis.",
  },
] as const;

export const cta = {
  title: "Need Assistance? We're Here to Help!",
  text: "If you require immediate assistance or have questions about our services, don't hesitate to reach out. Our team is ready to support you with any urgent needs.",
  button: "Contact Us",
};

export const aboutSection = {
  title: "About Us",
  intro:
    "FenoMed Medical Equipment Importer is a dynamic company specializing in importing high-quality medical equipment, consumables, and supplies. Established in 2016, we have built a solid platform based on innovation and exceptional customer service, resulting in significant growth across all areas, including turnover, employee numbers, geographic expansion, and product offerings.",
  heading: "Who We Are",
  lead: "We are a leading importer and distributor of medical equipment and supplies, committed to advancing healthcare in Ethiopia through innovative solutions.",
  points: [
    "Specialized in Invitro Diagnostics (IVD) equipment and consumables.",
    "Exclusive distributor for internationally recognized brands from the USA, UK, China, and the Middle East.",
    "Dedicated to after-sales support, including installation, commissioning, and maintenance services.",
  ],
  closing:
    "As a trusted partner for healthcare providers, FenoMed works hand in hand with manufacturers to enhance brand visibility, improve marketing efforts, and drive mutual success in Ethiopia.",
  image: about,
  imageAlt: "Product demonstration with FenoMed Medical Equipment Importer Team",
};

export const productsSection = {
  title: "Products",
  intro:
    "FenoMed Medical Equipment Importer offers a wide range of high-quality medical equipment, consumables, and supplies. We cater to various healthcare needs, ensuring that institutions receive reliable, cutting-edge solutions to enhance patient care and diagnostics.",
  items: [
    {
      image: p1,
      name: "Lab Shaker & Orbital Mixer",
      alt: "Centrifuge Machine Lab Shaker LCD Digital Display Orbital Shaker Mixer for Liquid Mixing Work Plates Shock Mixing Laboratory Equipment",
    },
    { image: p2, name: "AS Anke 16 HD Anatom CT Scan Machine", alt: "AS Anke 16 HD Anatom CT Scan Machine" },
    { image: p3, name: "ANKE 64 Clarity CT Scanner", alt: "ANKE 64 Clarity CT Scanner" },
    { image: p4, name: "Electrolyte Analyzers and Consumables", alt: "Electrolyte Analyzers and Consumables" },
    { image: p5, name: "United Imaging iuStar 300", alt: "United Imaging iuStar 300" },
    { image: p6, name: "Patient Monitor Hwatime H8", alt: "Patient Monitor Hwatime H8" },
    { image: p7, name: "Hematology Analyzer Machine", alt: "Hematology Analyzer Machine" },
    { image: p8, name: "HTI BioChem FC 120", alt: "HTI BioChem FC 120" },
  ],
};

export const gallerySection = {
  title: "Gallery",
  intro:
    "At FenoMed Medical Equipment Importer, we believe that contributing to the health and well-being of our community goes beyond supplying medical equipment. We are deeply committed to initiatives that uplift healthcare standards and support the broader community in Ethiopia.",
  items: [
    { image: g20, alt: "lumiraDx with FenoMed Medical Equipment Importer CEO" },
    { image: g21, alt: "FenoMed Medical Equipment Importer Team at YAYE primary Hospital" },
    { image: g1, alt: "FenoMed Medical Equipment Importer Team in Afar Region Aba Ala" },
    { image: g2, alt: "FenoMed Medical Equipment Importer Team in Atsbi (Mulu Assefa) Primary Hospital Tigray" },
    { image: g5, alt: "FenoMed Medical Equipment Importer Team in Leha Primary Hospital" },
    { image: g9, alt: "FenoMed Medical Equipment Importer Team in Freweyni" },
    { image: g7, alt: "FenoMed Medical Equipment Importer Team in Bedeno" },
    { image: g8, alt: "FenoMed Medical Equipment Importer Team in Federal Harar Police Hospital" },
    { image: g9, alt: "FenoMed Medical Equipment Importer Team in Freweyeni" },
    { image: g10, alt: "FenoMed Medical Equipment Importer Team in Hurso" },
    { image: g11, alt: "FenoMed Medical Equipment Importer Team in Jaldu" },
    { image: g12, alt: "FenoMed Medical Equipment Importer Team in Liben" },
    { image: g13, alt: "FenoMed Medical Equipment Importer Team in Lumame" },
    { image: g14, alt: "FenoMed Medical Equipment Importer Team in Ethiopia Medical" },
    { image: g15, alt: "CEO of FenoMed Medical Equipment Importer" },
    { image: g16, alt: "FenoMed Medical Equipment Importer Team Gallery" },
  ],
};

export const contactSection = {
  title: "Contact",
  intro:
    "We are here to assist you with any inquiries or support you may need. Feel free to reach out to us for information about our products, services, or any other questions you might have.",
};

export const newsletter = {
  title: "Our Newsletter",
  text: "Don't miss any updates on our new items and all the astonishing offers we bring for you.",
};
