import { Pool } from 'pg';

let pool: Pool | null = null;

export function getPool() {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      }
    });
  }
  return pool;
}

export async function query(text: string, params?: unknown[]) {
  const pool = getPool();
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result;
  } finally {
    client.release();
  }
}

// Template literal function that mimics @vercel/postgres sql``
export function sql(strings: TemplateStringsArray, ...values: unknown[]) {
  let queryText = '';
  let paramIndex = 1;
  const params: unknown[] = [];

  for (let i = 0; i < strings.length; i++) {
    queryText += strings[i];
    if (i < values.length) {
      params.push(values[i]);
      queryText += `$${paramIndex++}`;
    }
  }

  return query(queryText, params);
}

// Also export sql object with query method for compatibility
sql.query = async (text: string, params?: unknown[]) => {
  return await query(text, params);
};