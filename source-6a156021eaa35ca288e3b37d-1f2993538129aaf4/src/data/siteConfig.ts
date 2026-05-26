// ============================================================
// JUSTDOWOW - SITE CONFIGURATION
// Edit this file to update all website content without touching components.
// ============================================================

export const siteConfig = {
  brand: {
    name: "JUSTDOWOW",
    tagline: "Digital Marketing Agency",
    logo: "JDW",
  },

  contact: {
    whatsapp: "9990066953",
    whatsappMessage: "Hi! I'd like to grow my brand with JUSTDOWOW.",
    instagram: "https://www.instagram.com/justdowow",
    email: "hello@justdowow.com",
    phone: "+91 99900 66953",
  },

  hero: {
    headline: "Your Brand Deserves More Than Just Marketing.",
    subheadline:
      "We create strategies, content, and campaigns that turn attention into growth.",
    cta1: { label: "Start Growing", href: "#contact" },
    cta2: { label: "View Our Work", href: "#portfolio" },
    // Replace with your own image URL or use a local path
    backgroundImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80",
  },

  stats: [
    { value: "340+", label: "Campaigns Launched" },
    { value: "8.7x", label: "Average ROI" },
    { value: "127M+", label: "Impressions Delivered" },
    { value: "94%", label: "Client Retention" },
  ],

  services: [
    {
      id: "social-media",
      icon: "social",
      title: "Social Media Marketing",
      description:
        "Platform-native content strategies that build communities, drive engagement, and convert followers into loyal customers.",
    },
    {
      id: "ads",
      icon: "ads",
      title: "Meta & Google Ads",
      description:
        "Precision-targeted paid campaigns engineered for maximum ROAS — every rupee tracked, optimized, and multiplied.",
    },
    {
      id: "web",
      icon: "web",
      title: "Website Development",
      description:
        "High-performance websites built for conversion — blazing fast, mobile-first, and optimized to turn visitors into buyers.",
    },
    {
      id: "branding",
      icon: "brand",
      title: "Branding & Creative Design",
      description:
        "Visual identities that stop thumbs mid-scroll. Logo systems, brand guides, and creatives built for modern audiences.",
    },
    {
      id: "video",
      icon: "video",
      title: "Video Editing & Content",
      description:
        "Reels, ads, and cinematic brand films — produced to hook in the first 3 seconds and drive action at the end.",
    },
    {
      id: "seo",
      icon: "seo",
      title: "SEO & Growth Strategy",
      description:
        "Organic growth infrastructure that compounds over time — from keyword architecture to technical SEO and backlink building.",
    },
  ],

  growthStats: [
    { metric: "Avg. Follower Growth", value: "+312%", period: "in 90 days", color: "cyan" },
    { metric: "Lead Cost Reduction", value: "-64%", period: "vs industry avg", color: "lime" },
    { metric: "Avg. ROAS Achieved", value: "8.7x", period: "paid campaigns", color: "violet" },
    { metric: "Organic Traffic Lift", value: "+248%", period: "in 6 months", color: "amber" },
  ],

  whyUs: [
    {
      number: "01",
      title: "Creative-First Mindset",
      description:
        "Every campaign starts with a big idea. Creativity drives performance — we never sacrifice one for the other.",
    },
    {
      number: "02",
      title: "Performance-Focused",
      description:
        "Beautiful work that converts. We obsess over metrics so your brand growth is measurable, not just visible.",
    },
    {
      number: "03",
      title: "Fast Communication",
      description:
        "No ghosting, no delays. We move at the speed of social media — same-day replies, rapid execution.",
    },
    {
      number: "04",
      title: "Result-Oriented Campaigns",
      description:
        "Everything we do ties back to your goals. Awareness, leads, sales — we engineer the path to each.",
    },
    {
      number: "05",
      title: "Modern Strategies",
      description:
        "AI-augmented workflows, trend-forward content, and platform algorithms we understand deeply.",
    },
    {
      number: "06",
      title: "Full-Stack Execution",
      description:
        "Strategy through delivery — one team, one vision, zero handoff friction.",
    },
  ],

  portfolio: [
    {
      id: 1,
      title: "Aurelia Skincare",
      category: "Branding + Social Media",
      result: "+420% engagement",
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80",
      color: "#ff6b6b",
    },
    {
      id: 2,
      title: "NovaTech Solutions",
      category: "Google Ads + SEO",
      result: "8.3x ROAS",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      color: "#00d4ff",
    },
    {
      id: 3,
      title: "Verdant Organics",
      category: "Video + Reels",
      result: "2.1M views",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
      color: "#00ff88",
    },
    {
      id: 4,
      title: "Luxe Living",
      category: "Meta Ads + Website",
      result: "340 leads/month",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
      color: "#b06aff",
    },
    {
      id: 5,
      title: "FuelUp Fitness",
      category: "Full-Stack Marketing",
      result: "+180% revenue",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
      color: "#ff9f43",
    },
    {
      id: 6,
      title: "Elara Jewelry",
      category: "Branding + Content",
      result: "3x brand awareness",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
      color: "#ffd93d",
    },
  ],

  testimonials: [
    {
      id: 1,
      name: "Rahul Mehta",
      role: "Founder, Aurelia Skincare",
      text: "JUSTDOWOW completely transformed how we show up online. Our engagement exploded and the quality of our content looks like a funded startup. Worth every rupee.",
      avatar: "RM",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "CMO, NovaTech Solutions",
      text: "We were burning cash on ads with nothing to show. JDW rebuilt our entire paid strategy and within 60 days we were seeing 8x returns. Game-changing team.",
      avatar: "PS",
      rating: 5,
    },
    {
      id: 3,
      name: "Arjun Verma",
      role: "CEO, FuelUp Fitness",
      text: "Fast, creative, and obsessively focused on results. They think like growth partners, not just vendors. Our revenue is up 180% since we started working with them.",
      avatar: "AV",
      rating: 5,
    },
    {
      id: 4,
      name: "Sneha Kapoor",
      role: "Brand Director, Elara Jewelry",
      text: "The visual identity they created for us is stunning. Every piece of content feels premium and intentional. Our luxury customers feel it too.",
      avatar: "SK",
      rating: 5,
    },
    {
      id: 5,
      name: "Vikram Nair",
      role: "Founder, Verdant Organics",
      text: "2 million views on a single Reel campaign. I didn't believe it was possible until JUSTDOWOW made it happen. They understand modern platforms like no one else.",
      avatar: "VN",
      rating: 5,
    },
  ],

  cta: {
    headline: "Ready To Grow Without Limits?",
    subheadline:
      "Let's build something remarkable together. Tell us about your brand.",
    formFields: {
      name: "Your Name",
      email: "Email Address",
      phone: "Phone Number",
      brand: "Brand / Company Name",
      message: "What are your goals?",
    },
  },

  nav: [
    { label: "Services", href: "#services" },
    { label: "Results", href: "#growth" },
    { label: "Work", href: "#portfolio" },
    { label: "About", href: "#why" },
    { label: "Contact", href: "#contact" },
  ],
};
