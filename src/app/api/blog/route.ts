import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { cookies } from 'next/headers';

// Helper function to check admin authentication
async function isAuthenticated() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('admin_session')?.value;

  if (!sessionToken) return false;

  const result = await sql`
    SELECT email FROM admin_sessions 
    WHERE session_token = ${sessionToken}
    AND expires_at > NOW()
  `;

  return result.rows.length > 0;
}

// Helper function to generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// Helper function to estimate reading time
function estimateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}

// GET /api/blog - Get all blog posts (public) or with drafts (admin)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const isAdmin = await isAuthenticated();
    const status = searchParams.get('status');
    const featured = searchParams.get('featured');
    const limit = searchParams.get('limit');
    const offset = searchParams.get('offset') || '0';

    let query = `
      SELECT id, title, slug, excerpt, featured_image, tags, status, 
             featured, view_count, reading_time, author_email,
             published_at, created_at, updated_at
      FROM blog_posts
    `;

    const conditions = [];
    const params = [];

    // If not admin, only show published posts
    if (!isAdmin) {
      conditions.push('status = $1');
      params.push('published');
    } else if (status) {
      conditions.push(`status = $${params.length + 1}`);
      params.push(status);
    }

    if (featured === 'true') {
      conditions.push(`featured = $${params.length + 1}`);
      params.push(true);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY ';
    if (!isAdmin) {
      query += 'published_at DESC';
    } else {
      query += 'created_at DESC';
    }

    if (limit) {
      query += ` LIMIT $${params.length + 1}`;
      params.push(limit);
    }

    query += ` OFFSET $${params.length + 1}`;
    params.push(offset);

    const result = await sql.query(query, params);

    return NextResponse.json({
      posts: result.rows,
      total: result.rows.length
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
      { status: 500 }
    );
  }
}

// POST /api/blog - Create new blog post (admin only)
export async function POST(request: NextRequest) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const {
      title,
      content,
      excerpt,
      tags = [],
      status = 'draft',
      featured = false,
      featured_image,
      seo_title,
      seo_description
    } = await request.json();

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      );
    }

    const slug = generateSlug(title);
    const reading_time = estimateReadingTime(content);

    // Check if slug already exists
    const existingPost = await sql`
      SELECT id FROM blog_posts WHERE slug = ${slug}
    `;

    if (existingPost.rows.length > 0) {
      return NextResponse.json(
        { error: 'A post with this title already exists' },
        { status: 409 }
      );
    }

    const published_at = status === 'published' ? new Date().toISOString() : null;

    const result = await sql`
      INSERT INTO blog_posts (
        title, slug, content, excerpt, tags, status, featured,
        featured_image, reading_time, seo_title, seo_description, published_at
      ) VALUES (
        ${title}, ${slug}, ${content}, ${excerpt}, ${tags}, ${status}, 
        ${featured}, ${featured_image}, ${reading_time}, ${seo_title}, 
        ${seo_description}, ${published_at}
      ) RETURNING *
    `;

    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error('Error creating blog post:', error);
    return NextResponse.json(
      { error: 'Failed to create blog post' },
      { status: 500 }
    );
  }
}
