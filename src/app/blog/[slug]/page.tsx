'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Tag, Eye, Menu, X, Globe, ArrowRight } from 'lucide-react';
import ThemeToggle from '../../../components/ThemeToggle';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image?: string;
  tags: string[];
  featured: boolean;
  reading_time: number;
  published_at: string;
  view_count: number;
  seo_title?: string;
  seo_description?: string;
}

export default function BlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    if (params.slug) {
      fetchPost(params.slug as string);
    }
  }, [params.slug]);

  const fetchPost = async (slug: string) => {
    try {
      const response = await fetch(`/api/blog/${slug}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          setError('Blog post not found');
        } else {
          setError('Failed to load blog post');
        }
        return;
      }

      const data = await response.json();
      setPost(data);

      // Update page title and meta if SEO data exists
      if (data.seo_title) {
        document.title = data.seo_title;
      } else {
        document.title = `${data.title} | GFX Studios Blog`;
      }

      // Update meta description
      if (data.seo_description) {
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
          metaDescription.setAttribute('content', data.seo_description);
        }
      }
    } catch (error) {
      console.error('Error fetching post:', error);
      setError('Failed to load blog post');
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

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-[#a060fd] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading blog post...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {error || 'Post Not Found'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The blog post you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-[#a060fd] text-white px-6 py-3 rounded-full hover:bg-[#9050ed] transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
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
                    <Link
                      href="/blog"
                      className="text-[#a060fd] font-medium text-sm border-b-2 border-[#a060fd] pb-1"
                    >
                      Blog
                    </Link>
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
                    <Link
                      href="/blog"
                      className="block text-[#a060fd] font-medium text-lg"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Blog
                    </Link>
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

      <article className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#a060fd] hover:text-[#9050ed] transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </motion.div>

          {/* Featured Image */}
          {post.featured_image && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="aspect-video relative overflow-hidden rounded-2xl mb-8"
            >
              <Image
                src={post.featured_image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
              {post.featured && (
                <div className="absolute top-6 left-6">
                  <span className="bg-[#a060fd] text-white text-sm font-semibold px-3 py-1 rounded-full">
                    Featured Post
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 text-sm text-[#a060fd] bg-[#a060fd]/10 px-3 py-1 rounded-full"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800 pb-6">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {formatDate(post.published_at)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.reading_time} min read
              </span>
              <span className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                {post.view_count} views
              </span>
            </div>
          </motion.header>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-a:text-[#a060fd] prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 dark:prose-strong:text-white prose-code:text-[#a060fd] prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-900 prose-pre:border prose-pre:border-gray-200 dark:prose-pre:border-gray-800 max-w-none"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
            >
              {post.content}
            </ReactMarkdown>
          </motion.div>

          {/* Share Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">Enjoyed this article?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Check out our other blog posts for more insights.
                </p>
              </div>
              <Link
                href="/blog"
                className="bg-[#a060fd] text-white px-6 py-3 rounded-full hover:bg-[#9050ed] transition-colors duration-200"
              >
                More Articles
              </Link>
            </div>
          </motion.div>
        </div>
      </article>
    </div>
  );
}
