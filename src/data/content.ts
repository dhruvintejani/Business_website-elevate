import type { Service, TeamMember, Testimonial, Project, ProcessStep, Stat, NavLink } from '../types';

export const navLinks: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

export const services: Service[] = [
  {
    id: 'brand-strategy',
    title: 'Brand Strategy',
    description: 'We craft compelling brand identities that resonate with your target audience and set you apart from competitors.',
    icon: 'Sparkles',
    features: [
      'Brand positioning & messaging',
      'Visual identity development',
      'Brand guidelines creation',
      'Competitive analysis',
    ],
    category: 'strategy',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Custom web solutions built with cutting-edge technologies for optimal performance and scalability.',
    icon: 'Code',
    features: [
      'Custom web applications',
      'E-commerce solutions',
      'CMS development',
      'API integrations',
    ],
    category: 'development',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'User-centered design that creates intuitive, engaging experiences across all digital touchpoints.',
    icon: 'Palette',
    features: [
      'User research & testing',
      'Wireframing & prototyping',
      'Interface design',
      'Design systems',
    ],
    category: 'design',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Data-driven marketing strategies that amplify your brand and drive measurable results.',
    icon: 'TrendingUp',
    features: [
      'SEO optimization',
      'Content marketing',
      'Social media strategy',
      'PPC campaigns',
    ],
    category: 'marketing',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Applications',
    description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
    icon: 'Smartphone',
    features: [
      'iOS & Android development',
      'Cross-platform solutions',
      'App store optimization',
      'Ongoing maintenance',
    ],
    category: 'development',
  },
  {
    id: 'consulting',
    title: 'Digital Consulting',
    description: 'Strategic guidance to help you navigate digital transformation and achieve your business goals.',
    icon: 'Lightbulb',
    features: [
      'Digital transformation',
      'Technology roadmaps',
      'Process optimization',
      'Growth strategies',
    ],
    category: 'strategy',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Alexandra Chen',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    bio: 'Visionary leader with 15+ years in digital transformation.',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: '2',
    name: 'Marcus Williams',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    bio: 'Award-winning designer shaping brand experiences.',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: '3',
    name: 'Sarah Mitchell',
    role: 'Head of Development',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    bio: 'Full-stack architect building scalable solutions.',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: '4',
    name: 'David Park',
    role: 'Strategy Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    bio: 'Strategic thinker driving measurable business growth.',
    social: { linkedin: '#', twitter: '#' },
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jennifer Adams',
    role: 'CEO',
    company: 'TechVentures Inc.',
    content: 'Elevate Digital transformed our online presence completely. Their strategic approach and attention to detail resulted in a 300% increase in qualified leads. They\'re not just vendors—they\'re true partners in our success.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Founder',
    company: 'StartupLab',
    content: 'The team at Elevate brings exceptional creativity and technical expertise. They delivered our platform ahead of schedule and exceeded every expectation. Our user engagement has never been higher.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    role: 'Marketing Director',
    company: 'GlobalBrand Co.',
    content: 'Working with Elevate Digital was a game-changer. Their design thinking and user-focused approach helped us achieve a 250% improvement in conversion rates. Highly recommend their services.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'TechVentures Platform',
    category: 'Web Development',
    description: 'A comprehensive SaaS platform for startup management with real-time analytics and collaboration tools.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'AWS'],
    link: '#',
  },
  {
    id: '2',
    title: 'Luxe Fashion Rebrand',
    category: 'Brand Identity',
    description: 'Complete brand transformation for a luxury fashion retailer, including visual identity and digital presence.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    tags: ['Branding', 'UI/UX', 'E-commerce'],
    link: '#',
  },
  {
    id: '3',
    title: 'HealthFirst Mobile App',
    category: 'Mobile Development',
    description: 'An intuitive health tracking application with personalized insights and seamless device integration.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    tags: ['React Native', 'Health Tech', 'AI'],
    link: '#',
  },
  {
    id: '4',
    title: 'EcoStart Marketing Campaign',
    category: 'Digital Marketing',
    description: 'Multi-channel marketing campaign that increased brand awareness by 400% for an eco-friendly startup.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
    tags: ['SEO', 'Content', 'Social Media'],
    link: '#',
  },
  {
    id: '5',
    title: 'FinanceFlow Dashboard',
    category: 'UI/UX Design',
    description: 'Enterprise financial dashboard with complex data visualization and intuitive user workflows.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['Dashboard', 'Data Viz', 'Enterprise'],
    link: '#',
  },
  {
    id: '6',
    title: 'Urban Eats Platform',
    category: 'E-commerce',
    description: 'Full-stack food delivery platform connecting local restaurants with customers across the city.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop',
    tags: ['Next.js', 'PostgreSQL', 'Stripe'],
    link: '#',
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: 'Discovery',
    description: 'We dive deep into understanding your business, goals, audience, and competitive landscape.',
    icon: 'Search',
  },
  {
    id: 2,
    title: 'Strategy',
    description: 'We develop a comprehensive roadmap tailored to achieve your specific objectives.',
    icon: 'Target',
  },
  {
    id: 3,
    title: 'Design',
    description: 'Our creative team crafts stunning visuals and intuitive experiences.',
    icon: 'Palette',
  },
  {
    id: 4,
    title: 'Development',
    description: 'We build robust, scalable solutions using cutting-edge technologies.',
    icon: 'Code',
  },
  {
    id: 5,
    title: 'Launch',
    description: 'Rigorous testing and seamless deployment to ensure everything works perfectly.',
    icon: 'Rocket',
  },
  {
    id: 6,
    title: 'Optimize',
    description: 'Continuous monitoring, analysis, and improvement to maximize results.',
    icon: 'TrendingUp',
  },
];

export const stats: Stat[] = [
  { value: '250', label: 'Projects Delivered', suffix: '+' },
  { value: '98', label: 'Client Satisfaction', suffix: '%' },
  { value: '15', label: 'Years Experience', suffix: '+' },
  { value: '50', label: 'Team Members', suffix: '+' },
];

export const companyValues = [
  {
    title: 'Excellence',
    description: 'We pursue perfection in every pixel and line of code, never settling for mediocrity.',
    icon: 'Award',
  },
  {
    title: 'Innovation',
    description: 'We stay ahead of trends and embrace new technologies to deliver cutting-edge solutions.',
    icon: 'Lightbulb',
  },
  {
    title: 'Collaboration',
    description: 'We believe the best results come from true partnership with our clients.',
    icon: 'Users',
  },
  {
    title: 'Integrity',
    description: 'We build trust through transparency, honesty, and always delivering on our promises.',
    icon: 'Shield',
  },
];

export const contactInfo = {
  address: 'mota varachha , surat',
  phone: '+91 9913871759',
  email: 'dhruvintejani58242@gmail.com',
  hours: {
    weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM',
    weekend: 'Saturday - Sunday: Closed',
  },
};
