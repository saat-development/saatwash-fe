import heroMachine from '@/assets/images/hero-machine.png';
import heroMachine2 from '@/assets/images/hero-machine-2.png';
import heroMachine3 from '@/assets/images/hero-machine-3.png';
import aboutImage from '@/assets/images/about.jpg';

export const homeData = {
  hero: {
    title: 'Precision Hygiene.\nSystematic Order.',
    description:
      'Empowering property owners with smart washing solutions and professional hygiene management.',
    primaryButton: 'Browse Machine Solutions',
    secondaryButton: 'More About SAAT Wash',
    images: [heroMachine, heroMachine2, heroMachine3],
  },

  benefits: [
    {
      title: 'From Manual to Automated',
      description:
        'Say goodbye to manually tracking coins, schedules, and machine issues — let smart technology simplify and automate daily laundry operations for you.',
    },
    {
      title: 'From Guesswork to Real-Time Control',
      description:
        'Monitor machine status, usage, and revenue remotely instead of relying on on-site staff checks and outdated logs.',
    },
    {
      title: 'From Basic to Business-Ready',
      description:
        'Upgrade from traditional machines to smart systems built for the scale and demands of hotels, apartments, and commercial spaces.',
    },
    {
      title: 'From Limited Visibility to Smarter Decisions',
      description:
        'Turn real-time machine and usage data into valuable insights that help you understand your laundry operations and make better business decisions.',
    },
  ],
  services: [
    {
      title: 'Smart Laundry for Business',
      description:
        'Complete equipment solutions for hotels, apartments, and commercial laundry operations.',
      icon: '🏢',
    },
    {
      title: 'Intelligent Care For Home',
      description: 'Modern washing solutions designed for convenience and better hygiene.',
      icon: '🏠',
    },
  ],
  popularProducts: [
    {
      name: 'SAAT One Ultra',
      badge: 'Best Seller',
      tagline: 'Whisper-quiet washing for modern homes',
      price: 'From $1,290',
      image: '/images/product-one-ultra.png',
      specs: ['12kg capacity', 'App-controlled cycles', 'Thermal sanitize'],
    },
    {
      name: 'SAAT Pro Series',
      badge: 'Top Rated',
      tagline: 'Built for hotels and high-traffic laundry rooms',
      price: 'From $2,450',
      image: '/images/product-pro-series.png',
      specs: ['24kg capacity', 'Remote monitoring', 'Coin & app payment'],
    },
    {
      name: 'SAAT Compact',
      badge: 'New',
      tagline: 'Space-saving power for apartments',
      price: 'From $890',
      image: '/images/product-compact.png',
      specs: ['8kg capacity', 'Energy-saving mode', 'Quiet spin cycle'],
    },
  ],

  howItWorks: [
    {
      title: 'Tell Us Your Needs',
      description: 'Tell us about your property, business, or laundry requirements.',
    },
    {
      title: 'Choose the Right Solution',
      description: 'Our team helps you select the right laundry solution for your needs.',
    },
    {
      title: 'Professional Installation',
      description: 'Our professional team installs and prepares your laundry equipment.',
    },
    {
      title: 'Start Your Laundry Service',
      description: 'Start enjoying a smarter, more efficient, and reliable laundry experience.',
    },
  ],
  about: {
    title: 'About SAAT Wash',
    description:
      'SAAT Wash provides smart laundry solutions for both households and businesses, offering IoT-enabled self-service washing and drying services that deliver a convenient, efficient, and reliable laundry experience across Cambodia.',
    image: aboutImage,

    features: [
      {
        title: 'Health First',
        description: 'Removing 99.9% of bacteria with our patented thermal injection technology.',
      },
      {
        title: 'Efficient Flow',
        description: 'Optimizing energy cycles based on regional utility data automatically.',
      },
    ],
  },

  faq: [
    {
      question: 'How can I start SAAT Wash service?',
      answer: 'Contact our team and we will recommend the best solution.',
    },
    {
      question: 'Do you provide installation?',
      answer: 'Yes, our professional team provides installation.',
    },
    {
      question: 'How do I use SAAT Wash machine?',
      answer: 'Our team will guide you after installation.',
    },
    {
      question: 'What should I do if I have problems?',
      answer: 'Contact our support team anytime.',
    },
  ],

  cta: {
    title: 'Ready to automate your hygiene flow?',
    description:
      'Experience the future of laundry with SAAT Wash. Whether you need dependable washing solutions for your home or your business, our smart technology delivers efficient performance, reliable cleaning, and a simpler way to manage every wash cycle.',
    button1: 'Request Demo',
    button2: 'Contact Sales',
  },
};
