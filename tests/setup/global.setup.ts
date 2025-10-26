import { chromium, FullConfig } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting global setup...');
  
  // Validate environment variables
  const requiredEnvVars = ['API_BASE_URL'];
  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    throw new Error(`Missing required environment variables: ${missingVars.join(', ')}`);
  }
  
  console.log('✅ Environment variables validated');
  console.log(`📍 API Base URL: ${process.env.API_BASE_URL}`);
  
  // Optional: Set up test data or perform other global setup
  console.log('✅ Global setup completed');
}

export default globalSetup;
