'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  Calendar,
  Tag,
  Globe,
  Code,
  Database,
  Smartphone,
  Monitor,
  ShoppingCart,
  BarChart,
  Palette,
  Settings
} from 'lucide-react';

const allProjects = [
  {
    id: 1,
    title: "E-commerce Platform",
    category: "Full Stack Development",
    description: "Scalable e-commerce solution with microservices architecture, real-time inventory management, and advanced analytics dashboard.",
    image: "/logo_black.png",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
    liveUrl: "#",
    githubUrl: "#",
    date: "2024",
    featured: true,
    icon: ShoppingCart
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    category: "Web Application",
    description: "Real-time analytics dashboard with advanced data visualization, user management, and custom reporting features.",
    image: "/logo_white.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    date: "2024",
    featured: true,
    icon: BarChart
  },
  {
    id: 3,
    title: "Mobile Banking App",
    category: "Mobile Development",
    description: "Secure banking application with biometric authentication, real-time notifications, and seamless payment processing.",
    image: "/logo_black.png",
    technologies: ["React Native", "Firebase", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    date: "2023",
    featured: true,
    icon: Smartphone
  },
  {
    id: 4,
    title: "Portfolio Website",
    category: "Web Design",
    description: "Modern portfolio website with smooth animations, responsive design, and content management system.",
    image: "/logo_white.png",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "Sanity"],
    liveUrl: "#",
    githubUrl: "#",
    date: "2023",
    featured: false,
    icon: Monitor
  },
  {
    id: 5,
    title: "Task Management Tool",
    category: "Productivity App",
    description: "Collaborative task management platform with real-time updates, team collaboration, and project tracking.",
    image: "/logo_black.png",
    technologies: ["Vue.js", "Laravel", "MySQL", "Socket.io"],
    liveUrl: "#",
    githubUrl: "#",
    date: "2023",
    featured: false,
    icon: Settings
  },
  {
    id: 6,
    title: "Brand Identity System",
    category: "Design System",
    description: "Complete brand identity and design system with components library, style guide, and brand guidelines.",
    image: "/logo_white.png",
    technologies: ["Figma", "Adobe CC", "React", "Storybook"],
    liveUrl: "#",
    githubUrl: "#",
    date: "2023",
    featured: false,
    icon: Palette
  }
];

const categories = ["All", "Full Stack Development", "Web Application", "Mobile Development", "Web Design", "Productivity App", "Design System"];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = selectedCategory === "All" 
    ? allProjects 
    : allProjects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-[#a060fd] transition-colors duration-200 mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-[#a060fd]">Projects</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-3xl">
              Explore our portfolio of successful projects across web development, mobile apps, and digital solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="flex flex-wrap gap-3 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-[#a060fd] text-white'
                    : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                whileHover={{ y: -8 }}
              >
                <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-3xl overflow-hidden hover:border-[#a060fd]/40 transition-all duration-300 hover:shadow-xl hover:shadow-[#a060fd]/10 h-full">
                  {/* Project Image */}
                  <div className="relative h-48 bg-gradient-to-br from-[#a060fd]/20 to-gray-800/50 flex items-center justify-center overflow-hidden">
                    <div className="w-16 h-16 bg-[#a060fd]/30 rounded-2xl flex items-center justify-center">
                      <project.icon className="w-8 h-8 text-[#a060fd]" />
                    </div>
                    
                    {/* Overlay on hover */}
                    <motion.div 
                      className="absolute inset-0 bg-[#a060fd]/20 flex items-center justify-center gap-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.a
                        href={project.liveUrl}
                        className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Github className="w-5 h-5 text-white" />
                      </motion.a>
                    </motion.div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-[#a060fd] font-semibold uppercase tracking-wider">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        {project.date}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#a060fd] transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="text-xs bg-gray-700/50 text-gray-300 px-2 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
