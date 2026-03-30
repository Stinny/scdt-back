import dotenv from 'dotenv';

// Load environment variables as early as possible
dotenv.config();

// Export a verification function
export function verifyEnv() {
  const required = ['MONGODB_URI'];
  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    console.error(`❌ ERROR: Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
  }

  console.log('✓ Environment variables loaded');
  console.log('  - MONGODB_URI:', process.env.MONGODB_URI ? '✓' : '✗');
}
