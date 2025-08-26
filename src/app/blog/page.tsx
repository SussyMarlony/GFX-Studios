'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag, Menu, X, Globe } from 'lucide-react';
import ThemeToggle from '../../components/ThemeToggle';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  featured_image?: string;
  tags: string[];
  featured: boolean;
  reading_time: number;
  published_at: string;
  view_count: number;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    fetchPosts();
  }, [filter]);

  const fetchPosts = async () => {
    try {
      const params = new URLSearchParams();
      if (filter === 'featured') {
        params.append('featured', 'true');
      }
      
      const response = await fetch(`/api/blog?${params.toString()}`);
      const data = await response.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const filteredPosts = posts;

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-[#a060fd] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading blog posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      {/* Navigation */}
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
                {/* Logo */}
                <motion.div 
                  className="flex items-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link href="/">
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
                  </Link>
                </motion.div>
                
                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center justify-center flex-1">
                  <div className="flex items-center space-x-6 lg:space-x-8">
                    <Link
                      href="/#why-choose"
                      className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-sm font-medium"
                    >
                      About
                    </Link>
                    <Link
                      href="/#services"
                      className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-sm font-medium"
                    >
                      Services
                    </Link>
                    <Link
                      href="/#pricing"
                      className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-sm font-medium"
                    >
                      Pricing
                    </Link>
                    <span className="text-[#a060fd] font-medium text-sm border-b-2 border-[#a060fd] pb-1">
                      Blog
                    </span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="hidden md:flex items-center space-x-4">
                  <ThemeToggle />
                  
                  <Link
                    href="/#contact"
                    className="flex items-center space-x-2 text-gray-300 dark:text-gray-300 hover:text-white dark:hover:text-white transition-colors duration-200 text-sm font-medium"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>Contact</span>
                  </Link>
                  
                  <Link
                    href="/#projects"
                    className="flex items-center space-x-2 bg-white dark:bg-white text-gray-900 dark:text-gray-900 px-4 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-100 transition-colors duration-200 text-sm font-medium"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Our Work</span>
                  </Link>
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
                    <Link
                      href="/#why-choose"
                      className="block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-lg font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      About
                    </Link>
                    <Link
                      href="/#services"
                      className="block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-lg font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Services
                    </Link>
                    <Link
                      href="/#pricing"
                      className="block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 text-lg font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Pricing
                    </Link>
                    <span className="block text-[#a060fd] font-medium text-lg">
                      Blog
                    </span>
                    <div className="pt-4 border-t border-gray-200/50 dark:border-gray-700/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">Theme</span>
                        <ThemeToggle />
                      </div>
                      <Link
                        href="/#contact"
                        className="flex items-center space-x-2 text-[#a060fd] font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <ArrowRight className="w-4 h-4" />
                        <span>Contact</span>
                      </Link>
                      <Link
                        href="/#projects"
                        className="flex items-center space-x-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-full font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Globe className="w-4 h-4" />
                        <span>Our Work</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">Blog</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Insights & <span className="text-[#a060fd]">Expertise</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-[60ch] mx-auto leading-relaxed">
              Explore our latest thoughts on web development, design trends, and digital innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Options */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-[#a060fd] text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              All Posts
            </button>
            <button
              onClick={() => setFilter('featured')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === 'featured'
                  ? 'bg-[#a060fd] text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              Featured
            </button>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="pb-20 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 dark:text-gray-400 text-lg">No blog posts found.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  className="group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href={`/blog/${post.slug}`}>
                    <div className="bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30 rounded-2xl overflow-hidden hover:border-[#a060fd]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#a060fd]/10 h-full">
                      {/* Featured Image */}
                      {post.featured_image && (
                        <div className="aspect-video relative overflow-hidden">
                          <Image
                            src={post.featured_image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {post.featured && (
                            <div className="absolute top-4 left-4">
                              <span className="bg-[#a060fd] text-white text-xs font-semibold px-2 py-1 rounded-full">
                                Featured
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="p-6">
                        {/* Tags */}
                        {post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {post.tags.slice(0, 2).map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="inline-flex items-center gap-1 text-xs text-[#a060fd] bg-[#a060fd]/10 px-2 py-1 rounded-full"
                              >
                                <Tag className="w-3 h-3" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Title */}
                        <h2 className="text-lg font-bold mb-3 text-gray-900 dark:text-white group-hover:text-[#a060fd] transition-colors duration-300 line-clamp-2">
                          {post.title}
                        </h2>

                        {/* Excerpt */}
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>

                        {/* Meta Info */}
                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDate(post.published_at)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {post.reading_time} min read
                            </span>
                          </div>

                          <span className="flex items-center gap-1 text-[#a060fd] group-hover:gap-2 transition-all duration-200">
                            Read more <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
