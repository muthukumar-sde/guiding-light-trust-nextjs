import { neon } from '@neondatabase/serverless';

async function init() {
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is missing in .env');
    process.exit(1);
  }

  console.log('Connecting to Neon...');
  const sql = neon(process.env.DATABASE_URL);

  try {
    console.log('Creating form_submissions table if it does not exist...');
    await sql`
      CREATE TABLE IF NOT EXISTS form_submissions (
        id SERIAL PRIMARY KEY,
        form_name VARCHAR(50) NOT NULL,
        name VARCHAR(100),
        phone VARCHAR(20),
        email VARCHAR(255) NOT NULL,
        message TEXT,
        submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(20) DEFAULT 'new'
      );
    `;
    console.log('Table form_submissions created or verified successfully!');
  } catch (error) {
    console.error('Error creating table:', error);
  }
}

init();
