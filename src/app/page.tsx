'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { 
  Code, 
  Database, 
  Globe, 
  Rocket, 
  Zap, 
  Shield, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Search,
  Building,
  Settings,
  CloudLightning,
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Target,
  PenTool,
  Layers,
  BarChart,
  Headphones,
  Monitor
} from 'lucide-react';
import { createAvatar } from '@dicebear/core';
import { adventurer } from '@dicebear/collection';
import BookingModal from '../components/BookingModal';
import ThemeToggle from '../components/ThemeToggle';

const services = [
  { name: 'Web Development', icon: Code },
  { name: 'Full Stack Solutions', icon: Database },
  { name: 'E-commerce Platforms', icon: Globe },
  { name: 'API Development', icon: CloudLightning },
  { name: 'Database Design', icon: Database },
  { name: 'Cloud Integration', icon: Rocket },
  { name: 'Mobile Apps', icon: Globe },
  { name: 'DevOps & Deployment', icon: Settings }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "TechStart Inc.",
    text: "They not only execute on our ideas, but add their own perspective and suggest iterations based on their experience. I see them as a developer with a much needed business mindset and that's what I most appreciated - someone who would challenge us and add their expertise.",
    rating: 5,
    initials: "SJ",
    bgColor: "bg-pink-500"
  },
  {
    name: "Michael Chen",
    company: "E-commerce Solutions", 
    text: "The web platform they built increased our sales by 150%. Their technical expertise combined with business understanding made all the difference in our digital transformation.",
    rating: 5,
    initials: "MC",
    bgColor: "bg-blue-500"
  },
  {
    name: "Emily Rodriguez",
    company: "SaaS Startup",
    text: "From concept to production in just 6 weeks. The scalable architecture they built handles thousands of users seamlessly. Exceptional technical skills and project management.",
    rating: 5,
    initials: "ER",
    bgColor: "bg-green-500"
  }
];

const projects = [
  {
    title: "E-commerce Platform",
    category: "Full Stack Development",
    image: "/logo_black.png",
    description: "Scalable e-commerce solution with microservices architecture"
  },
  {
    title: "SaaS Dashboard",
    category: "Web Application",
    image: "/logo_white.png",
    description: "Real-time analytics dashboard with advanced data visualization"
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Development", 
    image: "/logo_black.png",
    description: "Secure banking application with biometric authentication"
  }
];

const teamMembers = [
  {
    name: "Julian Charles Macato",
    role: "Lead Full Stack Developer",
    seed: "julian-macato",
    description: "Specializes in React, Node.js, and cloud architecture. Leads complex projects with 5+ years of experience.",
    icon: Code
  },
  {
    name: "Dylan Andrei Rodriguez", 
    role: "Frontend Specialist",
    seed: "dylan-rodriguez",
    description: "Expert in modern frontend frameworks and responsive design. Creates beautiful, interactive user experiences.",
    icon: Monitor
  },
  {
    name: "Ravin Eduard Aguelo",
    role: "Backend Engineer", 
    seed: "ravin-aguelo",
    description: "Database design and API development specialist. Builds scalable, secure backend systems.",
    icon: Database
  },
  {
    name: "Ken Shin",
    role: "DevOps Engineer", 
    seed: "ken-shin",
    description: "Cloud infrastructure and deployment specialist. Ensures reliable, scalable system architecture.",
    icon: CloudLightning
  },
  {
    name: "Marlon C. Isaguirre Jr.",
    role: "Project Manager", 
    seed: "marlon-isaguirre",
    description: "Coordinates projects and client communications. Ensures timely delivery and quality assurance.",
    icon: BarChart
  }
];

const pricingPlans = [
  {
    name: "Starter",
    price: "₱5,000",
    period: "month",
    description: "For small businesses that need a fast, professional website.",
    features: [
      "1–3 pages website",
      "Google Maps setup",
      "Hosting & updates included",
      "Monthly check-in call",
      "Basic SEO setup",
      "Mobile responsive design"
    ],
    contract: "3-month minimum commitment",
    highlighted: false
  },
  {
    name: "Growth",
    price: "₱12,000",
    period: "month",
    description: "For businesses ready to scale and attract more leads.",
    features: [
      "4–6 pages website",
      "Advanced SEO setup",
      "Monthly content updates",
      "1 new feature per month",
      "KPI tracking & calls",
      "Analytics dashboard",
      "Email integration"
    ],
    contract: "6-month minimum commitment",
    highlighted: true
  },
  {
    name: "Premium",
    price: "₱25,000",
    period: "month",
    description: "For brands that want a full digital presence + marketing.",
    features: [
      "Custom/e-commerce site",
      "Social media strategy",
      "3 posts per month",
      "Priority support",
      "Detailed KPI reviews",
      "A/B testing",
      "Advanced integrations"
    ],
    contract: "6-month minimum commitment",
    highlighted: false
  }
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentProject, setCurrentProject] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      {/* Navigation with scroll animation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className={`mt-4 rounded-2xl border transition-all duration-300 ${
              isScrolled 
                ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-gray-200/50 dark:border-gray-700/50 shadow-xl' 
                : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-gray-300/50 dark:border-gray-800/50'
            }`}
            animate={{
              scale: isScrolled ? 0.95 : 1,
              y: isScrolled ? 8 : 0
            }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                {/* Logo - Centered when mobile menu is closed */}
                <motion.div 
                  className="flex items-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image 
                    src="/logo_black.png" 
                    alt="GFX Studios Logo" 
                    width={120} 
                    height={40} 
                    className="h-10 w-auto dark:hidden" 
                  />
                  <Image 
                    src="/logo_white.png" 
                    alt="GFX Studios Logo" 
                    width={120} 
                    height={40} 
                    className="h-10 w-auto hidden dark:block" 
                  />
                </motion.div>
                
                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center justify-center flex-1">
                  <div className="flex items-center space-x-6 lg:space-x-8">
                                         {[
                       { name: 'About', href: '#why-choose' },
                       { name: 'Services', href: '#services' },
                       { name: 'Pricing', href: '#pricing' },
                       { name: 'Blog', href: '/blog' }
                     ].map((item, index) => (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-sm font-medium"
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.name}
                      </motion.a>
                    ))}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="hidden md:flex items-center space-x-4">
                  <ThemeToggle />
                  
                  <motion.button 
                    onClick={() => setIsBookingModalOpen(true)}
                    className="flex items-center space-x-2 text-gray-300 dark:text-gray-300 hover:text-white dark:hover:text-white transition-colors duration-200 text-sm font-medium"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>Let&apos;s Talk</span>
                  </motion.button>
                  
                                     <motion.a
                     href="#projects"
                     className="flex items-center space-x-2 bg-white dark:bg-white text-gray-900 dark:text-gray-900 px-4 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-100 transition-colors duration-200 text-sm font-medium"
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                     transition={{ duration: 0.2 }}
                   >
                     <Globe className="w-4 h-4" />
                     <span>See Our Work</span>
                   </motion.a>
                </div>

                {/* Mobile menu button */}
                <motion.button
                  className="md:hidden text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  whileTap={{ scale: 0.95 }}
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.button>
              </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="md:hidden border-t border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="px-6 py-4 space-y-4">
                                         {[
                       { name: 'About', href: '#why-choose' },
                       { name: 'Services', href: '#services' },
                       { name: 'Pricing', href: '#pricing' },
                       { name: 'Blog', href: '/blog' }
                     ].map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-lg font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    ))}
                    <div className="pt-4 border-t border-gray-200/50 dark:border-gray-700/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">Theme</span>
                        <ThemeToggle />
                      </div>
                      <button 
                        onClick={() => {
                          setIsBookingModalOpen(true);
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center space-x-2 text-[#a060fd] font-medium"
                      >
                        <ArrowRight className="w-4 h-4" />
                        <span>Let&apos;s Talk</span>
                      </button>
                                             <a
                         href="#projects"
                         className="flex items-center space-x-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-full font-medium"
                         onClick={() => setIsMobileMenuOpen(false)}
                       >
                         <Globe className="w-4 h-4" />
                         <span>See Our Work</span>
                       </a>
          </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <motion.div 
            className="absolute top-20 left-10 w-72 h-72 bg-[#a060fd]/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-20 right-10 w-96 h-96 bg-[#a060fd]/20 rounded-full blur-3xl"
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.6, 0.4]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Build{' '}
              <motion.span 
                className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 bg-[#a060fd] rounded-2xl md:rounded-3xl mx-2"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Code className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 text-white" />
              </motion.span>{' '}
              your
              <br />
              <motion.span 
                className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 bg-[#a060fd] rounded-2xl md:rounded-3xl mx-2"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Rocket className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12 text-white" />
              </motion.span>{' '}
              <span className="text-[#a060fd]">digital</span>{' '}
              <motion.span 
                className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 bg-[#a060fd] rounded-2xl md:rounded-3xl mx-2"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Globe className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14 text-white" />
              </motion.span>{' '}
              future
            </motion.h1>
            
            <motion.p 
              className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-[60ch] mx-auto leading-relaxed px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              We&apos;re a creative web studio that helps small businesses and teams get online without the big upfront costs. 
              For one simple monthly fee, we build and manage your website, keep it updated, and even help with marketing.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button 
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-[#a060fd] hover:bg-[#9050ed] text-white px-6 py-3 rounded-full font-semibold text-base transition-all duration-200 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a060fd] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book a free strategy call
              </motion.button>
              <motion.a 
                href="#projects"
                className="text-[#a060fd] underline underline-offset-4 decoration-2 hover:underline-offset-6 font-semibold text-base transition-all duration-200 w-full sm:w-auto"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                View our portfolio
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          className="absolute top-1/4 left-4 lg:left-10 w-16 h-16 lg:w-20 lg:h-20 bg-[#a060fd]/20 rounded-3xl backdrop-blur-sm flex items-center justify-center"
          animate={{ 
            y: [0, -20, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Zap className="w-8 h-8 text-[#a060fd]" />
        </motion.div>
        <motion.div 
          className="absolute bottom-1/4 right-4 lg:right-10 w-12 h-12 lg:w-16 lg:h-16 bg-[#a060fd]/30 rounded-full backdrop-blur-sm flex items-center justify-center"
          animate={{ 
            y: [0, 20, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Database className="w-6 h-6 text-[#a060fd]" />
        </motion.div>
             </section>

               {/* Tech Stack Carousel */}
        <section className="py-12 lg:py-16 overflow-hidden bg-gray-50/50 dark:bg-gray-900/20">
          <div className="relative">
            {/* Infinite scrolling carousel */}
            <div className="flex animate-scroll-left">
              {/* First set of logos */}
              <div className="flex items-center shrink-0 space-x-12 sm:space-x-16 lg:space-x-20 pl-12 sm:pl-16 lg:pl-20">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" alt="Firebase" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110 dark:invert" />
                <img src="https://neon.com/favicon/favicon.png" alt="Neon Database" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
              </div>
              {/* Second set for seamless loop */}
              <div className="flex items-center shrink-0 space-x-12 sm:space-x-16 lg:space-x-20 pl-12 sm:pl-16 lg:pl-20">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" alt="Firebase" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110 dark:invert" />
                <img src="https://neon.com/favicon/favicon.png" alt="Neon Database" className="h-10 lg:h-14 w-auto opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-110" />
              </div>
            </div>
          </div>
        </section>
 
       {/* Why Choose Us Section */}
      <section id="why-choose" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16 lg:mb-24"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">Features</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
              Why choose{' '}
              <span className="text-[#a060fd]">GFX Studios</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Think of us as your low-stress tech partner — you focus on your business, we handle the rest.
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: "No Huge Upfront Costs",
                description: "Start with a simple monthly fee instead of paying ₱80k+ upfront",
                icon: Zap,
                delay: 0.1
              },
              {
                title: "Everything Included",
                description: "Hosting, backups, updates, and ongoing support in one price",
                icon: Shield,
                delay: 0.2
              },
              {
                title: "Grows With You",
                description: "Upgrade anytime as your business needs expand",
                icon: BarChart,
                delay: 0.3
              },
              {
                title: "Monthly Check-ins",
                description: "Regular calls to show progress and plan next steps",
                icon: Users,
                delay: 0.4
              },
              {
                title: "Modern Technology",
                description: "Built with the latest frameworks for speed and reliability",
                icon: Rocket,
                delay: 0.5
              },
              {
                title: "Flexible Support",
                description: "From simple websites to full marketing strategies",
                icon: Headphones,
                delay: 0.6
              }
            ].map((benefit, index) => (
              <motion.div 
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: benefit.delay }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="relative bg-white/80 dark:bg-gray-800/50 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 p-6 lg:p-8 rounded-3xl hover:border-[#a060fd]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#a060fd]/20 h-full">
                  <div className="inline-flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 bg-[#a060fd]/20 rounded-2xl mb-6">
                    <benefit.icon className="w-7 h-7 lg:w-8 lg:h-8 text-[#a060fd]" />
                  </div>
                  <h3 className="text-base lg:text-lg font-bold mb-3 text-gray-900 dark:text-white">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-xs lg:text-sm">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - Single Carousel */}
      <section id="projects" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">
              Featured{' '}
              <span className="text-[#a060fd]">Projects</span>
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-6">
              See how we&apos;ve helped businesses scale with modern web technologies
            </p>
            <Link 
              href="/projects"
              className="inline-flex items-center gap-2 text-[#a060fd] font-medium text-xs hover:gap-3 transition-all duration-300"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          
                    <div className="relative max-w-6xl mx-auto">
            <div className="overflow-hidden rounded-3xl">
              <motion.div 
                className="flex"
                animate={{ x: `-${currentProject * 100}%` }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {projects.map((project, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <motion.div 
                      className="bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30 rounded-3xl overflow-hidden hover:border-[#a060fd]/40 transition-all duration-300 hover:shadow-xl hover:shadow-[#a060fd]/10"
                      whileHover={{ y: -6 }}
                    >
                                             <div className="h-80 sm:h-96 lg:h-[28rem] bg-gradient-to-br from-[#a060fd]/20 to-gray-800/50 relative flex items-center justify-center p-8">
                        <div className="w-24 h-24 lg:w-32 lg:h-32 bg-[#a060fd]/30 rounded-3xl flex items-center justify-center shadow-2xl">
                          <Globe className="w-12 h-12 lg:w-16 lg:h-16 text-[#a060fd]" />
                        </div>
                        <div className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-lg"></div>
                        <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/20 rounded-md"></div>
                      </div>
                      <div className="p-6 lg:p-8">
                        <div className="text-xs text-[#a060fd] font-semibold mb-3 uppercase tracking-wider">
                          {project.category}
                        </div>
                        <h3 className="text-lg lg:text-xl font-bold mb-3 text-gray-900 dark:text-white">
                          {project.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>
            
            <motion.button 
              onClick={prevProject}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-[#a060fd] rounded-full flex items-center justify-center hover:bg-[#9050ed] transition-all duration-200 shadow-xl"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </motion.button>
            <motion.button 
              onClick={nextProject}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-[#a060fd] rounded-full flex items-center justify-center hover:bg-[#9050ed] transition-all duration-200 shadow-xl"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Development Process Section */}
      <section id="how-it-works" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-[#a060fd]">
              Our Development Process
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A streamlined approach that turns ideas into successful, scalable solutions.
            </p>
          </motion.div>
          
                     {/* Vertical Timeline */}
           <div className="relative max-w-3xl mx-auto">
             {/* Connecting line */}
             <div className="absolute left-5 md:left-6 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-800" />
 
             {[
               {
                 step: '01',
                 title: 'Discovery & Strategy',
                 description: 'Deep dive into goals and requirements with clear project roadmap creation.',
                 icon: Target,
               },
               {
                 step: '02',
                 title: 'UX/UI & Architecture',
                 description: 'Intuitive design and scalable system architecture with optimal tech stack selection.',
                 icon: PenTool,
               },
               {
                 step: '03',
                 title: 'Agile Development',
                 description: 'Sprint-based releases with regular updates, demos, and quality assurance.',
                 icon: Layers,
               },
               {
                 step: '04',
                 title: 'Launch & Optimization',
                 description: 'Production deployment, security hardening, and performance optimization.',
                 icon: Rocket,
               },
               {
                 step: '05',
                 title: 'Growth & Support',
                 description: 'Continuous maintenance, feature updates, and scaling support.',
                 icon: BarChart,
               },
             ].map((step, index) => (
               <motion.div
                 key={index}
                 className="relative pl-16 md:pl-20 pb-10"
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, delay: index * 0.05 }}
                 viewport={{ once: true, amount: 0.6 }}
               >
                 {/* Circular step marker */}
                 <div className="absolute left-1 md:left-2 top-1.5">
                   <div className="w-8 h-8 rounded-full bg-[#a060fd] text-white text-sm font-bold flex items-center justify-center shadow-sm">
                     {step.step}
                   </div>
                 </div>
 
                 {/* Content with icon and text */}
                 <div className="flex items-start gap-3">
                   <motion.div
                     className="w-10 h-10 rounded-xl bg-[#a060fd]/15 flex items-center justify-center text-[#a060fd]"
                     animate={{ y: [0, -3, 0] }}
                     transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                   >
                     <step.icon className="w-5 h-5" />
                   </motion.div>
                   <div>
                     <h3 className="text-base lg:text-lg font-bold mb-1 text-gray-900 dark:text-white">
                       {step.title}
                     </h3>
                     <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed">
                       {step.description}
                     </p>
                   </div>
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16 lg:mb-24"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
              Simple <span className="text-[#a060fd]">Pricing</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed mb-6">
              We keep things simple — no huge upfront fees, just one monthly price that covers everything.
            </p>
            <div className="inline-flex items-center gap-2 bg-gray-200/50 dark:bg-gray-800/50 rounded-full px-4 py-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-gray-600 dark:text-gray-300">All plans include hosting, backups, and ongoing support</span>
            </div>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {pricingPlans.map((plan, index) => (
              <motion.div 
                key={index}
                className={`relative group ${plan.highlighted ? 'lg:-mt-8' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="px-4 py-1.5 rounded-full text-sm font-semibold border border-[#a060fd] text-[#a060fd] bg-transparent backdrop-blur-sm">
                      Most Popular
                    </div>
                  </div>
                )}
                <div className={`relative bg-white/80 dark:bg-gray-800/50 backdrop-blur-md border p-8 lg:p-10 rounded-3xl transition-all duration-300 hover:shadow-2xl h-full ${
                  plan.highlighted 
                    ? 'border-[#a060fd]/50 hover:border-[#a060fd] hover:shadow-[#a060fd]/20' 
                    : 'border-gray-200/50 dark:border-gray-700/50 hover:border-[#a060fd]/50 hover:shadow-[#a060fd]/20'
                }`}>
                  <div className="text-center mb-6">
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                    <div className="mb-3">
                      <span className="text-2xl lg:text-3xl font-bold text-[#a060fd]">{plan.price}</span>
                      <span className="text-gray-500 dark:text-gray-400 text-sm">/{plan.period}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-xs">{plan.description}</p>
                    <p className="text-gray-500 text-xs mt-2">{plan.contract}</p>
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => setIsBookingModalOpen(true)}
                    className={`w-full py-4 rounded-full font-semibold text-base transition-all duration-200 ${
                      plan.highlighted
                        ? 'bg-[#a060fd] hover:bg-[#9050ed] text-white'
                        : 'border-2 border-[#a060fd] text-[#a060fd] hover:bg-[#a060fd] hover:text-white'
                    }`}
                  >
                    Get Started
                  </button>
              </div>
              </motion.div>
            ))}
            </div>
          
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-600 dark:text-gray-400 text-base mb-4">
              No upfront ₱80k+ website cost. Instead, one flat monthly fee that grows with your business.
            </p>
            <p className="text-[#a060fd] font-semibold text-sm">
              Flexible — upgrade anytime as your needs expand.
            </p>
          </motion.div>
              </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
              <span className="text-[#a060fd]">Technical</span>{' '}
              Expertise
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Full-stack development services to bring your digital vision to life
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30 p-4 lg:p-6 rounded-2xl text-center hover:border-[#a060fd]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#a060fd]/10 h-full flex flex-col items-center justify-center min-h-[120px]">
                  <motion.div 
                    className="w-12 h-12 lg:w-14 lg:h-14 bg-[#a060fd]/20 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#a060fd]/30 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    <service.icon className="w-6 h-6 lg:w-7 lg:h-7 text-[#a060fd]" />
                  </motion.div>
                  <h3 className="text-xs sm:text-xs lg:text-sm font-semibold text-gray-900 dark:text-white group-hover:text-[#a060fd] transition-colors duration-300 leading-tight">
                    {service.name}
                  </h3>
            </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 lg:py-20 bg-gray-50 dark:bg-gray-900/30">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">
              Meet the <span className="text-[#a060fd]">Team</span>
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The passionate developers behind your digital success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {teamMembers.map((member, index) => {
              const avatar = createAvatar(adventurer, {
                seed: member.seed,
                backgroundColor: ['a060fd'],
                hairColor: ['2c1b18', '724133', 'a55728', 'b58143', 'd5973e', 'e6b76a'],
                skinColor: ['9e5622', 'a16642', 'a86f42', 'b07843', 'c18b4c', 'd19f5b']
              });
              
              return (
                <motion.div 
                  key={index}
                  className="group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                >
                  <div className="text-center p-6 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30 rounded-2xl hover:border-[#a060fd]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#a060fd]/10">
                    {/* Avatar */}
                    <motion.div 
                      className="relative mx-auto mb-4 w-16 h-16"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-full h-full rounded-2xl overflow-hidden shadow-lg bg-[#a060fd]/20">
                        <img 
                          src={avatar.toDataUri()} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#a060fd]/30 rounded-lg flex items-center justify-center">
                        <member.icon className="w-3 h-3 text-[#a060fd]" />
            </div>
                    </motion.div>
                    
                    {/* Info */}
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1 group-hover:text-[#a060fd] transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="text-[#a060fd] font-medium text-xs mb-3">
                      {member.role}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed">
                      {member.description}
                    </p>
          </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>



      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="bg-[#a060fd] rounded-3xl p-8 lg:p-16 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-24 -translate-x-24"></div>
            </div>
            
            <div className="relative z-10">
              <div className="max-w-4xl">
                <motion.blockquote 
                  className="text-xl sm:text-2xl lg:text-3xl font-medium text-white leading-relaxed mb-12"
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  &ldquo;{testimonials[currentTestimonial].text}&rdquo;
                </motion.blockquote>
                
                <div className="flex items-center justify-between">
                  <motion.div 
                    className="flex items-center space-x-4"
                    key={`${currentTestimonial}-info`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <div className={`w-16 h-16 ${testimonials[currentTestimonial].bgColor} rounded-full flex items-center justify-center`}>
                      <span className="text-white font-bold text-lg">
                        {testimonials[currentTestimonial].initials}
                      </span>
                </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">
                        {testimonials[currentTestimonial].name}
                      </h4>
                      <p className="text-white/80">
                        {testimonials[currentTestimonial].company}
                      </p>
                    </div>
                  </motion.div>
                  
                  {/* Navigation buttons */}
                  <div className="flex space-x-3">
                    <motion.button
                      onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                      className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ChevronLeft className="w-6 h-6 text-white" />
                    </motion.button>
                    <motion.button
                      onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                      className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ChevronRight className="w-6 h-6 text-white" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section - Brand Colors */}
      <section className="py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="relative bg-gradient-to-br from-[#a060fd] via-[#9050ed] to-[#8040dd] rounded-3xl p-8 lg:p-12 overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Background Elements */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
              <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-white/20 rounded-full"></div>
              <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-white/30 rounded-full"></div>
            </div>
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              {/* Left Content */}
              <div className="flex-1 text-center lg:text-left">
                <motion.h2 
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Get better
                  <br />
                  <span className="text-gray-900">websites now.</span>
                </motion.h2>
                
                <motion.p 
                  className="text-xs lg:text-sm text-white/90 mb-6 max-w-lg leading-relaxed"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  Skip the lengthy hiring process. Gain an entire team ready to bring your vision to life.
                </motion.p>
                
                <motion.button 
                  onClick={() => setIsBookingModalOpen(true)}
                  className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold text-sm hover:bg-gray-100 transition-all duration-300 inline-flex items-center gap-2 shadow-xl hover:shadow-2xl"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowRight className="w-5 h-5" />
                  Book a free strategy call
                </motion.button>
              </div>
              
              {/* Right Visual Element */}
              <motion.div 
                className="flex-1 relative"
                initial={{ opacity: 0, x: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative max-w-md mx-auto">
                  {/* Computer/Monitor Representation */}
                  <div className="bg-gray-600 rounded-2xl p-4 shadow-2xl transform rotate-3 hover:rotate-6 transition-transform duration-300">
                    <div className="bg-gray-300 rounded-lg h-40 lg:h-48 flex items-center justify-center">
                      <div className="w-16 h-16 bg-[#a060fd] rounded-xl flex items-center justify-center">
                        <Code className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="bg-gray-700 h-3 rounded-b-lg mt-2"></div>
                  </div>
                  
                  {/* Floating Elements */}
                  <motion.div 
                    className="absolute -top-4 -right-4 w-8 h-8 bg-white/20 rounded-lg"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  ></motion.div>
                  <motion.div 
                    className="absolute -bottom-2 -left-2 w-6 h-6 bg-white/30 rounded-md"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  ></motion.div>
                  
                  {/* Hand Illustration (simplified) */}
                  <motion.div 
                    className="absolute bottom-0 right-8 w-20 h-12 bg-amber-200 rounded-t-full transform rotate-12"
                    animate={{ rotate: [12, 8, 12] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="absolute top-2 right-2 w-2 h-6 bg-amber-300 rounded-full transform -rotate-12"></div>
                  </motion.div>
                </div>
              </motion.div>
          </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200/50 dark:border-gray-700/50 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <Image 
                  src="/logo_black.png" 
                  alt="GFX Studios Logo" 
                  width={150} 
                  height={50} 
                  className="h-12 w-auto dark:hidden" 
                />
                <Image 
                  src="/logo_white.png" 
                  alt="GFX Studios Logo" 
                  width={150} 
                  height={50} 
                  className="h-12 w-auto hidden dark:block" 
                />
            </div>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm lg:text-base">
                Your low-stress tech partner for scalable web development and digital solutions.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold mb-6 text-gray-900 dark:text-white">Services</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-[#a060fd] transition-colors duration-200 cursor-pointer text-gray-600 dark:text-gray-400">Web Development</li>
                <li className="hover:text-[#a060fd] transition-colors duration-200 cursor-pointer">Monthly Website Plans</li>
                <li className="hover:text-[#a060fd] transition-colors duration-200 cursor-pointer">E-commerce Solutions</li>
                <li className="hover:text-[#a060fd] transition-colors duration-200 cursor-pointer">Digital Marketing</li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold mb-6 text-gray-900 dark:text-white">Contact</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="hover:text-[#a060fd] transition-colors duration-200 cursor-pointer">officialgfxstudios@gmail.com</li>
                <li className="hover:text-[#a060fd] transition-colors duration-200 cursor-pointer">+63 906 061 0563</li>
                <li 
                  onClick={() => setIsBookingModalOpen(true)}
                  className="hover:text-[#a060fd] transition-colors duration-200 cursor-pointer"
                >
                  Book a free call
                </li>
              </ul>
            </motion.div>
          </div>
          
          <motion.div 
            className="border-t border-gray-200/50 dark:border-gray-700/50 pt-8 text-center text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p>&copy; 2024 GFX Studios. All rights reserved. Your low-stress tech partner.</p>
          </motion.div>
        </div>
      </footer>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />
    </div>
  );
}