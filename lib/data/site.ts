export const siteConfig = {
  name: "Transform with Yoga",
  tagline: "Heal Naturally. Move Mindfully. Live Fully.",
  description:
    "Premium therapeutic yoga, Ayurveda, meditation, sound healing, and Reiki with Dr. Harsha Mohan (BAMS, MSc Yoga).",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://transformwithyoga.com",
  owner: {
    name: "Dr. Harsha Mohan",
    credentials: "BAMS, MSc Yoga",
    title: "Ayurvedic Doctor, Yoga Therapist & Holistic Healer",
    bio: "Dr. Harsha Mohan blends classical Ayurveda with therapeutic yoga, meditation, sound healing, and Reiki to help people restore balance in body, mind, and spirit.",
  },
  contact: {
    phone: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    email: "hello@transformwithyoga.com",
    emailHref: "mailto:hello@transformwithyoga.com",
    whatsapp: "https://wa.me/919876543210",
    instagram: "https://instagram.com/transformwithyoga",
    youtube: "https://youtube.com/@transformwithyoga",
    address: "Transform with Yoga Studio, Your City, India",
  },
  social: {
    instagram: "https://instagram.com/transformwithyoga",
    youtube: "https://youtube.com/@transformwithyoga",
    whatsapp: "https://wa.me/919876543210",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/schedule", label: "Schedule" },
  { href: "/conditions", label: "Conditions Treated" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
