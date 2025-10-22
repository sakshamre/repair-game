#!/usr/bin/env node

/**
 * Complete Test and Fix Script
 * Runs all tests and applies fixes automatically
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Complete Test and Fix Suite Starting...\n');

// Step 1: Run quick tests
console.log('1️⃣ Running Quick Tests...');
try {
  execSync('node scripts/quick-test.js', { stdio: 'inherit' });
} catch (err) {
  console.log('   ⚠️  Some tests failed, continuing with fixes...\n');
}

// Step 2: Fix admin syntax
console.log('2️⃣ Fixing Admin Syntax...');
try {
  execSync('node scripts/fix-admin-syntax.js', { stdio: 'inherit' });
} catch (err) {
  console.log('   ⚠️  Could not fix admin syntax automatically\n');
}

// Step 3: Fix profile loading
console.log('3️⃣ Fixing Profile Loading...');
try {
  execSync('node scripts/fix-profile-loading.js', { stdio: 'inherit' });
} catch (err) {
  console.log('   ⚠️  Could not fix profile loading automatically\n');
}

// Step 4: Check for missing dependencies
console.log('4️⃣ Checking Dependencies...');
const packageJsonPath = path.join(__dirname, '..', 'package.json');
if (fs.existsSync(packageJsonPath)) {
  console.log('   ✅ package.json exists');
} else {
  console.log('   ❌ package.json missing');
}

// Step 5: Check environment file
console.log('5️⃣ Checking Environment...');
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  console.log('   ✅ .env.local exists');
  const envContent = fs.readFileSync(envPath, 'utf8');
  const hasSupabaseUrl = envContent.includes('NEXT_PUBLIC_SUPABASE_URL');
  const hasSupabaseKey = envContent.includes('NEXT_PUBLIC_SUPABASE_ANON_KEY');
  const hasGoogleMaps = envContent.includes('NEXT_PUBLIC_GOOGLE_MAPS_API_KEY');
  
  console.log(`   ${hasSupabaseUrl ? '✅' : '❌'} Supabase URL configured`);
  console.log(`   ${hasSupabaseKey ? '✅' : '❌'} Supabase Key configured`);
  console.log(`   ${hasGoogleMaps ? '✅' : '❌'} Google Maps Key configured`);
} else {
  console.log('   ❌ .env.local missing - creating template...');
  
  const envTemplate = `# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Google Maps Configuration
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
`;
  
  fs.writeFileSync(envPath, envTemplate);
  console.log('   ✅ Created .env.local template - please fill in your keys');
}

// Step 6: Check for common file issues
console.log('6️⃣ Checking File Structure...');
const requiredFiles = [
  'app/page.js',
  'app/admin/page.js', 
  'app/profile/page.js',
  'components/GoogleMapView.js',
  'lib/supabaseClient.js'
];

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  const exists = fs.existsSync(filePath);
  console.log(`   ${exists ? '✅' : '❌'} ${file}`);
});

// Step 7: Create a simple health check endpoint
console.log('7️⃣ Creating Health Check...');
const healthCheckPath = path.join(__dirname, '..', 'app', 'api', 'health', 'route.js');
const healthCheckDir = path.dirname(healthCheckPath);

if (!fs.existsSync(healthCheckDir)) {
  fs.mkdirSync(healthCheckDir, { recursive: true });
}

const healthCheckContent = `export async function GET() {
  return Response.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    message: 'Repair Game API is healthy'
  });
}
`;

fs.writeFileSync(healthCheckPath, healthCheckContent);
console.log('   ✅ Created health check endpoint at /api/health');

// Step 8: Summary and next steps
console.log('\n📋 Summary and Next Steps:');
console.log('==========================');
console.log('1. Run: npm run test - to run all tests');
console.log('2. Run: npm run dev - to start development server');
console.log('3. Visit: http://localhost:3000/api/health - to check API health');
console.log('4. Visit: http://localhost:3000 - to check main app');
console.log('5. Visit: http://localhost:3000/admin - to check admin panel');
console.log('6. Visit: http://localhost:3000/profile - to check profile page');

console.log('\n🎯 Quick Commands:');
console.log('   npm run test:quick    - Run quick tests');
console.log('   npm run fix:admin    - Fix admin syntax');
console.log('   npm run fix:profile  - Fix profile loading');
console.log('   npm run dev          - Start development server');

console.log('\n✅ Test and fix suite complete!');

