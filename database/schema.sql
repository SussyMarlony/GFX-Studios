-- GFX Studios Database Schema
-- This file contains all database queries and schema definitions

-- Create bookings table for strategy call appointments
CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    company VARCHAR(255),
    company_size VARCHAR(50),
    project_type VARCHAR(100),
    budget_range VARCHAR(100),
    project_description TEXT,
    preferred_date DATE,
    preferred_time TIME,
    timezone VARCHAR(100),
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_bookings_email ON bookings(email);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at);
CREATE INDEX IF NOT EXISTS idx_bookings_preferred_date ON bookings(preferred_date);

-- Create contacts table for general inquiries
CREATE TABLE IF NOT EXISTS contacts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'unread',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for contacts
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);
CREATE INDEX IF NOT EXISTS idx_contacts_status ON contacts(status);

-- Create projects table for portfolio showcase
CREATE TABLE IF NOT EXISTS projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    image_url VARCHAR(500),
    project_url VARCHAR(500),
    technologies TEXT[], -- Array of technologies used
    featured BOOLEAN DEFAULT false,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for projects
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_projects_display_order ON projects(display_order);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
    id SERIAL PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    testimonial TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    project_id INTEGER REFERENCES projects(id),
    featured BOOLEAN DEFAULT false,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for testimonials
CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(featured);
CREATE INDEX IF NOT EXISTS idx_testimonials_rating ON testimonials(rating);

-- Insert sample data for projects
INSERT INTO projects (title, description, category, image_url, technologies, featured, display_order) VALUES
('E-commerce Platform', 'Modern e-commerce solution with advanced features and seamless user experience', 'Web Development', '/logo_black.png', ARRAY['React', 'Next.js', 'Stripe', 'PostgreSQL'], true, 1),
('Brand Identity Design', 'Complete brand redesign for tech startup including logo, colors, and guidelines', 'Branding', '/logo_white.png', ARRAY['Figma', 'Adobe Illustrator', 'Adobe Photoshop'], true, 2),
('Mobile App UI/UX', 'Intuitive mobile application design with focus on user experience and accessibility', 'App Design', '/logo_black.png', ARRAY['Figma', 'Principle', 'Adobe XD'], true, 3);

-- Insert sample testimonials
INSERT INTO testimonials (client_name, company, testimonial, rating, featured, display_order) VALUES
('Sarah Johnson', 'TechStart Inc.', 'GFX Studios transformed our online presence completely. Their team delivered beyond our expectations with incredible speed and quality.', 5, true, 1),
('Michael Chen', 'Local Café Chain', 'The website they built increased our online orders by 150%. Professional, reliable, and results-driven team.', 5, true, 2),
('Emily Rodriguez', 'E-commerce Store', 'From concept to launch in just 2 weeks. The design is beautiful and conversion rates have improved significantly.', 5, true, 3);

-- Queries for the application

-- Query to create a new booking
-- INSERT INTO bookings (name, email, phone, company, company_size, project_type, budget_range, project_description, preferred_date, preferred_time, timezone)
-- VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);

-- Query to get all bookings
-- SELECT * FROM bookings ORDER BY created_at DESC;

-- Query to get booking by ID
-- SELECT * FROM bookings WHERE id = $1;

-- Query to update booking status
-- UPDATE bookings SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2;

-- Query to get featured projects
-- SELECT * FROM projects WHERE featured = true ORDER BY display_order ASC;

-- Query to get all projects by category
-- SELECT * FROM projects WHERE category = $1 ORDER BY display_order ASC;

-- Query to get featured testimonials
-- SELECT * FROM testimonials WHERE featured = true ORDER BY display_order ASC;

-- Query to create contact inquiry
-- INSERT INTO contacts (name, email, subject, message) VALUES ($1, $2, $3, $4);

-- Query to get contact inquiries
-- SELECT * FROM contacts ORDER BY created_at DESC;

-- Update timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create blog_posts table for blog functionality
CREATE TABLE IF NOT EXISTS blog_posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    featured_image VARCHAR(500),
    tags TEXT[], -- Array of tags
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    featured BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    reading_time INTEGER, -- estimated reading time in minutes
    seo_title VARCHAR(60),
    seo_description VARCHAR(160),
    author_email VARCHAR(255) DEFAULT 'gfxstudios@gmail.com',
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for blog_posts
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_featured ON blog_posts(featured);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published_at ON blog_posts(published_at);
CREATE INDEX IF NOT EXISTS idx_blog_posts_tags ON blog_posts USING GIN(tags);

-- Create admin_sessions table for simple authentication
CREATE TABLE IF NOT EXISTS admin_sessions (
    id SERIAL PRIMARY KEY,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for admin_sessions
CREATE INDEX IF NOT EXISTS idx_admin_sessions_token ON admin_sessions(session_token);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_email ON admin_sessions(email);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires ON admin_sessions(expires_at);

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, tags, status, featured, reading_time, seo_title, seo_description, published_at) VALUES
(
    'Building Modern Web Applications with Next.js',
    'building-modern-web-applications-nextjs',
    'Discover how Next.js revolutionizes web development with server-side rendering, static generation, and seamless deployment.',
    '# Building Modern Web Applications with Next.js\n\nNext.js has become the go-to framework for React developers who want to build fast, SEO-friendly applications. In this comprehensive guide, we''ll explore the key features that make Next.js an excellent choice for modern web development.\n\n## Why Choose Next.js?\n\nNext.js offers several advantages over traditional React applications:\n\n- **Server-Side Rendering (SSR)**: Improve SEO and initial page load times\n- **Static Site Generation (SSG)**: Pre-render pages at build time for maximum performance\n- **API Routes**: Build full-stack applications with built-in API endpoints\n- **Automatic Code Splitting**: Load only the JavaScript you need\n- **Image Optimization**: Built-in image optimization for better performance\n\n## Getting Started\n\nTo create a new Next.js application, simply run:\n\n```bash\nnpx create-next-app@latest my-app\ncd my-app\nnpm run dev\n```\n\n## Key Features\n\n### 1. File-based Routing\n\nNext.js uses a file-based routing system. Create a new file in the `pages` directory, and it automatically becomes a route.\n\n### 2. API Routes\n\nBuild API endpoints directly in your Next.js application by creating files in the `pages/api` directory.\n\n### 3. Built-in CSS Support\n\nNext.js has built-in support for CSS Modules, Sass, and CSS-in-JS libraries.\n\n## Conclusion\n\nNext.js provides an excellent developer experience while delivering fast, scalable applications. Whether you''re building a simple website or a complex web application, Next.js has the tools you need to succeed.',
    ARRAY['Next.js', 'React', 'Web Development', 'JavaScript'],
    'published',
    true,
    8,
    'Building Modern Web Applications with Next.js | GFX Studios',
    'Learn how to build fast, SEO-friendly web applications using Next.js with server-side rendering and static generation.',
    CURRENT_TIMESTAMP - INTERVAL '7 days'
),
(
    'The Future of Web Design: Trends to Watch in 2024',
    'future-web-design-trends-2024',
    'Explore the latest web design trends shaping the digital landscape in 2024, from minimalism to interactive experiences.',
    '# The Future of Web Design: Trends to Watch in 2024\n\nWeb design continues to evolve at a rapid pace, driven by new technologies, changing user expectations, and innovative design philosophies. As we move through 2024, several key trends are shaping how we approach web design and user experience.\n\n## 1. Minimalist Design with Maximum Impact\n\nMinimalism isn''t new, but it''s evolving. Modern minimalist design focuses on:\n\n- **Purposeful whitespace**: Every element has breathing room\n- **Bold typography**: Let your fonts do the talking\n- **Strategic color use**: Less is more, but make it count\n- **Clean navigation**: Intuitive and uncluttered user paths\n\n## 2. Dark Mode as Standard\n\nDark mode has moved from trendy to essential. Benefits include:\n\n- Reduced eye strain for users\n- Better battery life on OLED devices\n- Modern, sophisticated aesthetic\n- Improved accessibility options\n\n## 3. Micro-Interactions and Subtle Animations\n\nSmall details make a big difference:\n\n- **Hover effects**: Provide immediate feedback\n- **Loading animations**: Keep users engaged\n- **Scroll-triggered animations**: Reveal content progressively\n- **Button transitions**: Confirm user actions\n\n## 4. Mobile-First Design Philosophy\n\nWith mobile traffic dominating:\n\n- Design for mobile screens first\n- Progressive enhancement for larger screens\n- Touch-friendly interfaces\n- Fast loading times\n\n## 5. Accessibility as a Priority\n\nInclusive design isn''t optional:\n\n- Proper color contrast ratios\n- Keyboard navigation support\n- Screen reader compatibility\n- Clear visual hierarchy\n\n## Conclusion\n\nThe future of web design lies in creating meaningful, accessible, and performant experiences. By embracing these trends while focusing on user needs, we can build websites that not only look great but truly serve their purpose.',
    ARRAY['Web Design', 'UI/UX', 'Trends', 'Design'],
    'published',
    true,
    6,
    'Future of Web Design: 2024 Trends | GFX Studios',
    'Discover the latest web design trends for 2024, including minimalism, dark mode, and accessibility-first design.',
    CURRENT_TIMESTAMP - INTERVAL '3 days'
),
(
    'Optimizing Website Performance: A Complete Guide',
    'optimizing-website-performance-guide',
    'Learn essential techniques to improve your website''s speed, SEO, and user experience with our comprehensive performance optimization guide.',
    '# Optimizing Website Performance: A Complete Guide\n\nWebsite performance directly impacts user experience, search engine rankings, and conversion rates. In this comprehensive guide, we''ll cover the essential techniques to make your website lightning-fast.\n\n## Why Performance Matters\n\nFast websites provide numerous benefits:\n\n- **Better User Experience**: Users expect pages to load in under 3 seconds\n- **Improved SEO**: Google considers page speed as a ranking factor\n- **Higher Conversions**: Faster sites convert better\n- **Reduced Bounce Rate**: Users stay longer on fast-loading sites\n\n## Core Web Vitals\n\nGoogle''s Core Web Vitals are essential metrics:\n\n### 1. Largest Contentful Paint (LCP)\n- Measures loading performance\n- Should occur within 2.5 seconds\n\n### 2. First Input Delay (FID)\n- Measures interactivity\n- Should be less than 100 milliseconds\n\n### 3. Cumulative Layout Shift (CLS)\n- Measures visual stability\n- Should be less than 0.1\n\n## Optimization Techniques\n\n### Image Optimization\n\n```javascript\n// Use Next.js Image component\nimport Image from ''next/image''\n\n<Image\n  src="/hero-image.jpg"\n  alt="Hero Image"\n  width={800}\n  height={600}\n  priority\n  placeholder="blur"\n/>\n```\n\n### Code Splitting\n\n```javascript\n// Dynamic imports for code splitting\nconst DynamicComponent = dynamic(() => import(''./HeavyComponent''), {\n  loading: () => <p>Loading...</p>,\n})\n```\n\n### Caching Strategies\n\n- **Browser Caching**: Set appropriate cache headers\n- **CDN Usage**: Distribute content globally\n- **Service Workers**: Cache resources for offline access\n\n### Bundle Analysis\n\nRegularly analyze your bundle size:\n\n```bash\nnpm run build\nnpm run analyze\n```\n\n## Performance Monitoring\n\nUse tools to track performance:\n\n- **Google PageSpeed Insights**\n- **Lighthouse**\n- **Web Vitals Chrome Extension**\n- **Real User Monitoring (RUM)**\n\n## Conclusion\n\nPerformance optimization is an ongoing process. Start with the biggest impact changes like image optimization and code splitting, then gradually implement more advanced techniques. Remember, every millisecond counts in creating exceptional user experiences.',
    ARRAY['Performance', 'Web Development', 'SEO', 'Optimization'],
    'published',
    false,
    10,
    'Website Performance Optimization Guide | GFX Studios',
    'Complete guide to website performance optimization including Core Web Vitals, image optimization, and caching strategies.',
    CURRENT_TIMESTAMP - INTERVAL '1 day'
);

-- Create triggers for updated_at
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_blog_posts_updated_at BEFORE UPDATE ON blog_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
