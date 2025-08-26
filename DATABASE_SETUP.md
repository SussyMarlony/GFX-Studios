# GFX Studios Database Setup

## Prerequisites

1. Create a Neon account at [neon.tech](https://neon.tech)
2. Create a new project in Neon
3. Get your connection string from the Neon dashboard

## Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in the root directory with your Neon connection string:

```env
DATABASE_URL="postgresql://username:password@hostname:port/database_name?sslmode=require"
```

Replace the placeholders with your actual Neon database credentials.

### 2. Database Schema

Run the SQL commands from `database/schema.sql` in your Neon database console or using a database client:

```bash
# Connect to your Neon database and run:
# Copy and paste the contents of database/schema.sql
```

This will create:
- `bookings` table for strategy call appointments
- `contacts` table for general inquiries  
- `projects` table for portfolio showcase
- `testimonials` table for client reviews
- `blog_posts` table for blog management
- `admin_sessions` table for authentication
- Sample data for projects, testimonials, and blog posts
- Proper indexes for performance
- Triggers for automatic timestamp updates

### 3. Database Tables Created

#### Bookings Table
- Stores strategy call appointment requests
- Includes contact info, company details, project requirements
- Status tracking (pending, confirmed, completed, etc.)

#### Contacts Table  
- General contact form submissions
- Subject and message fields
- Status tracking for follow-up

#### Projects Table
- Portfolio projects for showcase
- Categories, technologies, featured flag
- Display ordering for carousel

#### Testimonials Table
- Client testimonials and ratings
- Links to projects
- Featured flag for homepage display

### 4. API Endpoints

The application provides these API endpoints:

#### Public Endpoints
- `POST /api/bookings` - Create new booking appointment
- `GET /api/blog` - Get published blog posts
- `GET /api/blog/[slug]` - Get single blog post

#### Admin Endpoints (Authentication Required)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/verify` - Verify admin session
- `GET /api/bookings/admin` - List all bookings with filtering
- `PUT /api/bookings/admin` - Update booking status
- `POST /api/blog` - Create new blog post
- `PUT /api/blog/[slug]` - Update blog post
- `DELETE /api/blog/[slug]` - Delete blog post

### 5. Features

✅ **Booking System**: Professional booking modal with comprehensive form  
✅ **Blog Management**: Full-featured blog with markdown editor  
✅ **Admin Panel**: Complete admin interface for content management  
✅ **Authentication**: Secure admin login system  
✅ **Database Integration**: Neon PostgreSQL with connection pooling  
✅ **Responsive Design**: Works on all device sizes  
✅ **Type Safety**: Full TypeScript support  
✅ **Error Handling**: Graceful error management  
✅ **Dark Mode**: Complete light/dark theme support  

### 6. Usage

Once setup is complete:

1. Users can click "Book a free strategy call" buttons
2. Fill out the comprehensive booking form
3. Data is securely stored in Neon database
4. Confirmation message is displayed
5. Admin can view submissions in the database

### 7. Security Features

- Environment variable protection for connection string
- SQL injection prevention with parameterized queries
- Form validation on client and server
- Secure HTTPS connections to Neon

### 8. Admin Access

To access the admin panel:

1. Navigate to `/admin/login`
2. Use credentials: `gfxstudios@gmail.com` / `gfxstudiosisamazing`
3. Manage blog posts at `/admin`
4. View meeting requests at `/admin/bookings`

### 9. Database Connection

The application uses a custom database utility (`src/lib/db.ts`) that:
- Connects to Neon PostgreSQL using the `pg` library
- Provides connection pooling for better performance
- Supports template literal queries like `sql\`SELECT * FROM table\``
- Handles SSL connections required by Neon

### 10. Next Steps

Optional enhancements:

1. Set up email notifications for new bookings
2. Add calendar integration for scheduling
3. Implement file upload for blog featured images
4. Add email marketing integration
5. Create analytics dashboard

The database is production-ready and can handle high traffic loads with Neon's serverless PostgreSQL infrastructure.
