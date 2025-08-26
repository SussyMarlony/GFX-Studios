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

// GET /api/blog/[slug] - Get single blog post
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const isAdmin = await isAuthenticated();

    let query = `
      SELECT * FROM blog_posts WHERE slug = $1
    `;

    // If not admin, only show published posts
    if (!isAdmin) {
      query += ` AND status = 'published'`;
    }

    const result = await sql.query(query, [slug]);

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Blog post not found' },
        { status: 404 }
      );
    }

    const post = result.rows[0];

    // Increment view count for published posts (but not for admin previews)
    if (!isAdmin && post.status === 'published') {
      await sql`
        UPDATE blog_posts 
        SET view_count = view_count + 1 
        WHERE slug = ${slug}
      `;
      post.view_count += 1;
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blog post' },
      { status: 500 }
    );
  }
}

// PUT /api/blog/[slug] - Update blog post (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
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
      tags,
      status,
      featured,
      featured_image,
      seo_title,
      seo_description
    } = await request.json();

    // Check if post exists
    const existingPost = await sql`
      SELECT * FROM blog_posts WHERE slug = ${slug}
    `;

    if (existingPost.rows.length === 0) {
      return NextResponse.json(
        { error: 'Blog post not found' },
        { status: 404 }
      );
    }

    const currentPost = existingPost.rows[0];
    let newSlug = slug;

    // If title changed, generate new slug
    if (title && title !== currentPost.title) {
      newSlug = generateSlug(title);
      
      // Check if new slug conflicts with existing posts
      const slugConflict = await sql`
        SELECT id FROM blog_posts WHERE slug = ${newSlug} AND id != ${currentPost.id}
      `;

      if (slugConflict.rows.length > 0) {
        return NextResponse.json(
          { error: 'A post with this title already exists' },
          { status: 409 }
        );
      }
    }

    const reading_time = content ? estimateReadingTime(content) : currentPost.reading_time;
    
    // Handle published_at timestamp
    let published_at = currentPost.published_at;
    if (status === 'published' && !currentPost.published_at) {
      published_at = new Date().toISOString();
    } else if (status !== 'published') {
      published_at = null;
    }

    const result = await sql`
      UPDATE blog_posts SET
        title = COALESCE(${title}, title),
        slug = ${newSlug},
        content = COALESCE(${content}, content),
        excerpt = COALESCE(${excerpt}, excerpt),
        tags = COALESCE(${tags}, tags),
        status = COALESCE(${status}, status),
        featured = COALESCE(${featured}, featured),
        featured_image = COALESCE(${featured_image}, featured_image),
        reading_time = ${reading_time},
        seo_title = COALESCE(${seo_title}, seo_title),
        seo_description = COALESCE(${seo_description}, seo_description),
        published_at = ${published_at},
        updated_at = CURRENT_TIMESTAMP
      WHERE slug = ${slug}
      RETURNING *
    `;

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating blog post:', error);
    return NextResponse.json(
      { error: 'Failed to update blog post' },
      { status: 500 }
    );
  }
}

// DELETE /api/blog/[slug] - Delete blog post (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    if (!(await isAuthenticated())) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const result = await sql`
      DELETE FROM blog_posts WHERE slug = ${slug}
      RETURNING id
    `;

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Blog post not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    return NextResponse.json(
      { error: 'Failed to delete blog post' },
      { status: 500 }
    );
  }
}
