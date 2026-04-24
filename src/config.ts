// Site Configuration - SNDRKYT NAIL STUDIO
export interface SiteConfig {
  language: string;
  siteTitle: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "SNDRKYT Nail Atelier | Premium Nail Artistry",
  siteDescription: "Experience luxury nail artistry where precision meets creativity. Gel extensions, nail art, and spa manicures in an intimate studio setting.",
};

// Hero Section
export interface HeroConfig {
  backgroundText: string;
  heroImage: string;
  heroImageAlt: string;
  overlayText: string;
  brandName: string;
  navLinks: { label: string; href: string }[];
}

export const heroConfig: HeroConfig = {
  backgroundText: "SNDRKYT",
  heroImage: "/public/images/home.png",  // ⬅️ TRANSPARENT PNG of elegant hand with nails
  heroImageAlt: "Elegant manicured hand with artistic nail design",
  overlayText: "Nail Artistry",
  brandName: "SNDRKYT ",
  navLinks: [
    { label: "Portfolio", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Book Now", href: "#contact" },
  ],
};

// Intro Grid Section - Portfolio Gallery
export interface PortfolioImage {
  src: string;
  alt: string;
}

export interface IntroGridConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  portfolioImages: PortfolioImage[];
  accentText: string;
}

export const introGridConfig: IntroGridConfig = {
  titleLine1: "Artistry in",
  titleLine2: "Every Detail",
  description: "From minimalist chic to bold avant-garde designs, we transform your nails into wearable art. Each set is handcrafted with premium products and meticulous attention to detail.",
  portfolioImages: [
    { src: "https://thepinkissue.com/wp-content/uploads/2024/12/Abstract-gold-chrome-French-mani-on-a-milky-base.jpg.webp", alt: "French ombré with gold foil accents" },
    { src: "https://i.pinimg.com/1200x/42/f0/f1/42f0f15d215b1e4ba509c9f8363e1565.jpg", alt: "mermaid nail design" },
    { src: "https://i.pinimg.com/736x/28/cf/1f/28cf1fbda4a34e55ef3ef2cb864be75d.jpg", alt: "Stylish Chrome nails" },
    { src: "https://i.pinimg.com/736x/6d/97/50/6d9750443c5bf37afc7f12861f0468fd.jpg", alt: "Floral hand-painted nail art" },
    { src: "https://modernfashiondiva.com/wp-content/uploads/2025/10/SaveClip.App_464565192_946724047283312_6500075161462623850_n-1024x1024.jpg", alt: "Crystal embellished bridal nails" },
  ],
  accentText: "Est. 2024",
};

// Featured Projects Section - Signature Services
export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
}

export interface FeaturedProjectsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  viewAllText: string;
  viewAllHref: string;
  viewProjectText: string;
  projects: Project[];
}

export const featuredProjectsConfig: FeaturedProjectsConfig = {
  subtitle: "Signature Services",
  titleRegular: "Curated",
  titleItalic: "Experiences",
  viewAllText: "View All Services",
  viewAllHref: "#services",
  viewProjectText: "Book This Service",
  projects: [
    {
      id: 1,
      title: "The SNDRKYT Gel Experience",
      category: "Gel Extensions",
      year: "2 hrs",
      image: "https://i.pinimg.com/736x/9d/72/d1/9d72d1dc68c7c185cf96fb3f28390690.jpg",    // ⬅️ LUXURY GEL NAIL PHOTO
      description: "Full sculpting with premium soft gel for length and strength. Includes cuticle care, shaping, and your choice of color or art.",
    },
    {
      id: 2,
      title: "Avant-Garde Artistry",
      category: "Custom Nail Art",
      year: "3 hrs",
      image: "https://i.pinimg.com/736x/a1/0a/91/a10a91967def0493dc60cd66bb563d27.jpg",    // ⬅️ INTRICATE NAIL ART PHOTO
      description: "Bespoke hand-painted designs, 3D embellishments, and mixed media techniques. Perfect for special occasions or statement looks.",
    },
    {
      id: 3,
      title: "Spa Restoration",
      category: "Wellness Manicure",
      year: "90 min",
      image: "https://i.pinimg.com/736x/32/e7/b3/32e7b3862df11d20992ae0ff97d89f04.jpg",    // ⬅️ SPA MANICURE PHOTO
      description: "Rejuvenating treatment with paraffin, hot stone massage, and organic cuticle oils. Pure relaxation with beautiful results.",
    },
  ],
};

// Services Section - Detailed Menu
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
}

export interface ServicesConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2Italic: string;
  description: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  subtitle: "Our Menu",
  titleLine1: "Premium",
  titleLine2Italic: "Treatments",
  description: "Every service includes sanitation protocols, cuticle care, shaping, and finishing with premium long-lasting products.",
  services: [
    {
      iconName: "Sparkles",
      title: "Gel Manicure",
      description: "Long-lasting shine with builder gel strengthening. $65+",
    },
    {
      iconName: "Crown",
      title: "Gel-X Extensions",
      description: "Full length extensions with natural apex. $85+",
    },
    {
      iconName: "Palette",
      title: "Custom Artistry",
      description: "Hand-painted designs and embellishments. $25+/nail",
    },
    {
      iconName: "Heart",
      title: "Spa Pedicure",
      description: "Luxury foot care with massage and mask. $75+",
    },
    {
      iconName: "Gem",
      title: "Bridal Package",
      description: "Complete bridal nail experience with trials. $200+",
    },
    {
      iconName: "Star",
      title: "Nail Repair",
      description: "Restoration for damaged or bitten nails. $50+",
    },
  ],
};

// Why Choose Me Section - The Experience
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface FeatureCard {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface WhyChooseMeConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  statsLabel: string;
  stats: StatItem[];
  featureCards: FeatureCard[];
  wideImage: string;
  wideImageAlt: string;
  wideTitle: string;
  wideDescription: string;
}

export const whyChooseMeConfig: WhyChooseMeConfig = {
  subtitle: "The Experience",
  titleRegular: "Why SNDRKYT",
  titleItalic: "Atelier",
  statsLabel: "By The Numbers",
  stats: [
    { value: 500, suffix: "+", label: "Happy Clients" },
    { value: 100, suffix: "%", label: "Premium Products" },
    { value: 45, suffix: "min", label: "Avg. Service Time" },
  ],
  featureCards: [
    {
      image: "https://i.pinimg.com/736x/d1/57/7e/d1577ebb69a209490e0a04b949b4ae51.jpg",
      imageAlt: "Private nail studio suite",
      title: "Private Suites",
      description: "Intimate one-on-one service in a serene, sanitized environment",
    },
    {
      image: "https://i.pinimg.com/736x/5d/df/dc/5ddfdc4faea04b5f3a72b75ccda736b1.jpg",
      imageAlt: "Premium nail products",
      title: "Clean Beauty",
      description: "10-free, vegan, and cruelty-free products only",
    },
  ],
  wideImage: "https://images.unsplash.com/photo-1723756928988-6f964fdcdca1?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  wideImageAlt: " ",
  wideTitle: "Your Sanctuary",
  wideDescription: "A peaceful escape where artistry and relaxation converge. Every detail designed for your comfort.",
};

// Testimonials Section
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface TestimonialsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  testimonials: Testimonial[];
}

export const testimonialsConfig: TestimonialsConfig = {
  subtitle: "Client Love",
  titleRegular: "Beautiful",
  titleItalic: "Words",
  testimonials: [
    {
      id: 1,
      name: "Sophia Chen",
      role: "Regular Client",
      image: "https://i.pinimg.com/736x/3d/cb/09/3dcb09f2cfc757234dd9c29e17a06ae3.jpg",
      quote: "The attention to detail is unmatched. My nails have never looked this perfect, and the studio feels like a spa retreat.",
    },
    {
      id: 2,
      name: "Amara Johnson",
      role: "Bride",
      image: "https://i.pinimg.com/736x/2c/2b/44/2c2b44aad5b7dd74c58a1de844832cce.jpg",
      quote: "My wedding nails were absolute art. The custom design matched my dress perfectly. Worth every penny!",
    },
    {
      id: 3,
      name: "Riley Park",
      role: "Fashion Influencer",
      image: "https://i.pinimg.com/1200x/bd/3d/e5/bd3de55149c2c01a91dc6b3d763fa515.jpg",
      quote: "Finally found a nail artist who understands trends but prioritizes nail health. My gel extensions last 4+ weeks!",
    },
  ],
};

// FAQ Section
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  ctaText: string;
  ctaButtonText: string;
  ctaHref: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  subtitle: "Questions",
  titleRegular: "Common",
  titleItalic: "Inquiries",
  ctaText: "Ready to book your appointment?",
  ctaButtonText: "Reserve Your Spot",
  ctaHref: "#contact",
  faqs: [
    {
      id: "1",
      question: "How long do gel extensions last?",
      answer: "With proper care, our gel extensions typically last 3-4 weeks. We recommend fills every 2-3 weeks to maintain the integrity of the nail and prevent lifting.",
    },
    {
      id: "2",
      question: "Do you offer nail art consultations?",
      answer: "Yes! For complex designs or bridal packages, we offer complimentary 15-minute consultations to discuss your vision, review inspiration photos, and plan your custom artwork.",
    },
    {
      id: "3",
      question: "What sanitation protocols do you follow?",
      answer: "We exceed industry standards with hospital-grade sterilization, single-use files and buffers, and disposable pedicure liners. Your safety is our absolute priority.",
    },
    {
      id: "4",
      question: "Can I book for a group or event?",
      answer: "Absolutely! We host private parties for bridal showers, birthdays, or corporate events. Contact us for group rates and availability.",
    },
  ],
};

// Footer Section
export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  logoText: string;
  contactLabel: string;
  email: string;
  locationText: string;
  navigationLabel: string;
  navLinks: FooterLink[];
  socialLabel: string;
  socialLinks: SocialLink[];
  tagline: string;
  copyright: string;
  bottomLinks: FooterLink[];
}

export const footerConfig: FooterConfig = {
  logoText: "SNDRKYT",
  contactLabel: "Book Your Visit",
  email: "hello@SNDRKYTatelier.com",
  locationText: "123 Beauty Lane, Suite 200\nNew York, NY 10001",
  navigationLabel: "Explore",
  navLinks: [
    { label: "Portfolio", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],
  socialLabel: "Follow",
  socialLinks: [
    { iconName: "Instagram", href: "https://instagram.com", label: "Instagram" },
    { iconName: "TikTok", href: "https://tiktok.com", label: "TikTok" },
    { iconName: "Pinterest", href: "https://pinterest.com", label: "Pinterest" },
  ],
  tagline: "Where precision meets artistry.\nEvery nail tells a story.",
  copyright: "© 2024 SNDRKYT Nail Atelier. All rights reserved.",
  bottomLinks: [
    { label: "Cancellation Policy", href: "#" },
    { label: "Gift Cards", href: "#" },
  ],
};