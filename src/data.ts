import { Service, PortfolioProject, Testimonial, FAQItem, Stat } from './types';

export const SERVICES: Service[] = [
  {
    id: 'computer-engineering',
    title: 'Computer Engineering',
    shortDesc: 'Expert computer repairs, system upgrades, hardware maintenance, and diagnostics to keep your systems running flawlessly.',
    longDesc: 'Our engineering unit handles simple to complex hardware and software solutions. We extend the life of your systems and ensure they remain safe, efficient, and up to modern performance standards.',
    iconName: 'Cpu',
    features: [
      'Expert computer repairs & diagnostics',
      'Hardware maintenance & chip-level fixes',
      'Genuine software installation & OS upgrades',
      'System troubleshooting & performance opt',
      'Professional office & home networking setups',
      'Hardware upgrades (RAM addition, SSD swap)'
    ]
  },
  {
    id: 'website-development',
    title: 'Web Design & Development',
    shortDesc: 'Bespoke, blazing-fast, and responsive websites designed to scale your business and turn traffic into paying clients.',
    longDesc: 'From stunning landing pages to secure, robust e-commerce architectures, we engineer websites that are optimized for SEO, designed for engagement, and functional across all desktop and mobile screen sizes.',
    iconName: 'Code',
    features: [
      'Custom business branding & static websites',
      'High-converting modern landing pages',
      'Feature-rich e-commerce online stores',
      'Responsive web applications (React & Node)',
      'Professional visual portfolios',
      'Domain registration & reliable secure hosting'
    ]
  },
  {
    id: 'graphics-design',
    title: 'Graphics Design & Branding',
    shortDesc: 'Premium visual brand assets, flyers, logos, and marketing materials that project premium credibility and capture attention.',
    longDesc: 'We develop clean, modern, and memorable brand identities. Our visuals map directly to your marketing needs, ensuring that your business stands out and makes an elegant first impression.',
    iconName: 'Palette',
    features: [
      'High-fidelity corporate logo designs',
      'Premium event flyers, posters & banners',
      'Full business branding & color system planning',
      'Responsive social media content graphics',
      'Professional custom business card layouts',
      'Creative brochure & editorial publications'
    ]
  },
  {
    id: 'video-editing',
    title: 'Professional Video Editing',
    shortDesc: 'Stunning promotional ads, event summaries, motion design, and social media content crafted to tell compelling stories.',
    longDesc: 'Bring your footage to life. We specialize in color grading, audio synchronization, motion graphics, and narrative editing to produce cinematic and engaging promotional video content.',
    iconName: 'Video',
    features: [
      'Corporate & startup promotional videos',
      'High-impact cinematic social media adverts',
      'Professional YouTube production and editing',
      'Seamless event highlight reels',
      'Clean modern motion design & transitions',
      'Sleek subtitle integration & audio leveling'
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Professional Service',
    description: 'We adhere to global engineering and creative standards, delivering high-level executive workmanship.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Attention to Detail',
    description: 'From pixel-perfect web alignments to thoroughly tested hardware diagnostics, details matter.',
    iconName: 'CheckSquare'
  },
  {
    title: 'Timely Delivery',
    description: 'We value your schedule. Our agile development and repair workflows guarantee prompt milestones.',
    iconName: 'Clock'
  },
  {
    title: 'Affordable Solutions',
    description: 'Premium service with competitive pricing tailored to businesses, startups, and individuals.',
    iconName: 'DollarSign'
  },
  {
    title: 'Customer Satisfaction',
    description: 'We believe in collaborative iterations, keeping you informed at every level of the lifecycle.',
    iconName: 'Smile'
  },
  {
    title: 'Modern Practices',
    description: 'We use bleeding-edge technologies and modern practices for design, code, and diagnostics.',
    iconName: 'Zap'
  },
  {
    title: 'Reliable Support',
    description: 'Enjoy expert technical assistance post-delivery to guarantee smooth operation.',
    iconName: 'LifeBuoy'
  }
];

export const PORTFOLIO: PortfolioProject[] = [
  {
    id: 'proj-1',
    title: 'PrimeRetail E-Commerce Integration',
    category: 'web',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
    description: 'A full-scale, fast e-commerce platform built with modern client-side filters, premium animations, and responsive checkout fields.',
    tags: ['React', 'Tailwind CSS', 'Redux', 'Stripe']
  },
  {
    id: 'proj-2',
    title: 'CyberGuard Corporate Intranet Setup',
    category: 'engineering',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    description: 'A complete custom office network configuration, hardware diagnostic assessment, and active network troubleshooting for a tech hub.',
    tags: ['Networking', 'Troubleshooting', 'System Upgrades']
  },
  {
    id: 'proj-3',
    title: 'Aura Skincare Identity Design',
    category: 'graphics',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    description: 'A luxurious cosmetic brand identity featuring a minimalist logo, packaging concepts, custom social media flyers, and warm color palettes.',
    tags: ['Logo Design', 'Branding', 'Flyers', 'Figma']
  },
  {
    id: 'proj-4',
    title: 'ProMotions Real Estate Ad Reel',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    description: 'A highly engaging promotional advert for premium property sales with 3D tracker overlays, color grading, and dynamic text animation.',
    tags: ['Premiere Pro', 'After Effects', 'Color Grading']
  },
  {
    id: 'proj-5',
    title: 'Ibadan Tech Hub Co-working Website',
    category: 'web',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    description: 'A beautiful responsive web presence featuring booking systems, dynamic galleries, interactive seating charts, and seamless UX.',
    tags: ['Vite', 'Tailwind', 'Framer Motion']
  },
  {
    id: 'proj-6',
    title: 'Enterprise Workstation Refresh',
    category: 'engineering',
    image: 'https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&w=800&q=80',
    description: 'High-speed hardware upgrade and maintenance cycle for 24 business desktop workstations, swapping state storage for high-speed SSDs.',
    tags: ['Computer Repairs', 'SSD Upgrade', 'Maintenance']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Engr. Segun Adeyemi',
    role: 'Managing Director',
    company: 'Adeyemi & Sons Construction, Ibadan',
    content: 'Humility Infotech handled our corporate website development and brand identity. Their extreme professionalism, attention to detail, and timely response blew us away. Highly recommended!',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Mrs. Funmi Alabi',
    role: 'Proprietress',
    company: 'Excel Preparatory Academy, Ogbomosho',
    content: 'Our school computer laboratory systems were constantly breaking down until we contracted Humility Infotech. They resolved our networking issues, upgraded our operating systems, and set up routine maintenance.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Wale Ibrahim',
    role: 'Creative Director',
    company: 'Urban Threads Nigeria',
    content: 'I needed a highly professional promotional video and social media flyer design for my clothing line launch in Ibadan. Humility Infotech delivered premium, cinematic video work combined with spectacular flyer graphics.',
    rating: 5
  },
  {
    id: 'test-4',
    name: 'Amina Bello',
    role: 'Founder',
    company: 'Amina Organic Cosmetics',
    content: 'The custom logos and product branding provided by their designers raised my business layout to premium luxury levels. They offer international grade quality at very competitive local rates!',
    rating: 5
  }
];

export const STATS: Stat[] = [
  {
    id: 'stat-projects',
    value: 320,
    suffix: '+',
    label: 'Projects Completed',
    description: 'Successful web systems, repair cycles, and design deliveries.'
  },
  {
    id: 'stat-clients',
    value: 150,
    suffix: '+',
    label: 'Satisfied Clients',
    description: 'Local and international brands, academies, and business owners.'
  },
  {
    id: 'stat-delivered',
    value: 450,
    suffix: '+',
    label: 'Services Delivered',
    description: 'Tailored technology and graphic design assignments.'
  },
  {
    id: 'stat-experience',
    value: 6,
    suffix: '+ Years',
    label: 'Years of Experience',
    description: 'Consistently delivering top-tier technical and design expertise.'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Where are Humility Infotech offices located, and can I visit?',
    answer: 'Yes, you can visit us! We have two physical offices in Oyo State, Nigeria: Office 1 is located at "1, Aloba, Olodo Community, Ibadan, Oyo State, Nigeria" and Office 2 is located "Behind Nurudeen Grammar School, Ogbomosho, Oyo State, Nigeria". Feel free to stop by to discuss your projects or drop off system systems for evaluation.',
    category: 'General'
  },
  {
    id: 'faq-2',
    question: 'What types of systems repairs do you perform under Computer Engineering?',
    answer: 'We repair all major laptop and desktop brands (HP, Dell, Apple, Lenovo, ASUS, Acer, etc.). We troubleshoot hardware motherboard faults, swap cracked screens, repair charging ports, perform storage swaps (standard HDD to ultra-fast SSD upgrades), add RAM to boost sluggish systems, install original Operating Systems, clean physical cooling fans, and configure secure computer network connections.',
    category: 'Computer Engineering'
  },
  {
    id: 'faq-3',
    question: 'How long does a typical website design and development project take?',
    answer: 'Simple business card websites or standard landing pages take 3 to 7 working days. Comprehensive corporate websites or custom interactive portfolios usually take 10 to 18 working days, while complex e-commerce portals take 3 to 4 weeks. We follow strict milestone timelines and keep you updated throughout.',
    category: 'Web Development'
  },
  {
    id: 'faq-4',
    question: 'What is your revision policy for Logos and Graphics Design projects?',
    answer: 'We provide 3 distinct conceptual layout approaches for main logo designs, and offer unlimited minor revisions within the scope of your selected direction of flyer designs, banners, and business cards to ensure complete client satisfaction before final high-resolution delivery.',
    category: 'Graphics Design'
  },
  {
    id: 'faq-5',
    question: 'How do we request a custom service quote from Humility Infotech?',
    answer: 'You can easily request a quote through our interactive pricing calculator built directly into this website! Simply press the "Request a Quote" button, choose your exact services and project details, and instantly generate a formatted request. You can also contact us directly via email (humilityinfotech7@gmail.com), Call (09020640937 or 09172171790), or click the WhatsApp button to chat instantly with us.',
    category: 'General'
  },
  {
    id: 'faq-6',
    question: 'Is post-delivery maintenance and technical assistance included?',
    answer: 'Absolutely! All website projects come with free 1-month comprehensive technical assistance (security checks, backups, minor updates). Our Computer Engineering division also offers long-term corporate service contracts to keep school labs, corporate offices, and business centers operating smoothly with scheduled check-ups.',
    category: 'General'
  }
];

export const OFFICE_CONTACTS = {
  primaryPhone: '09020640937',
  secondaryPhone: '09172171790',
  email: 'humilityinfotech7@gmail.com',
  whatsappNumber: '09020640937',
  whatsappMessage: 'Hello Humility Infotech, I am interested in your services and would like more information.',
  office1: {
    address: '1, Aloba, Olodo Community, Ibadan, Oyo State, Nigeria',
    tagline: 'Ibadan Head Office'
  },
  office2: {
    address: 'Behind Nurudeen Grammar School, Ogbomosho, Oyo State, Nigeria',
    tagline: 'Ogbomosho Branch Office'
  }
};
export const WEB_TITLE = 'HUMILITY INFOTECH';
