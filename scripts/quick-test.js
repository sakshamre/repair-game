#!/usr/bin/env node

/**
 * Quick Test Suite for Repair Game App
 * Tests all critical functionality in under 30 seconds
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const googleMapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

console.log('🧪 Quick Test Suite Starting...\n');

// Test 1: Environment Variables
console.log('1️⃣ Testing Environment Variables...');
const envTests = {
  'Supabase URL': !!supabaseUrl,
  'Supabase Key': !!supabaseKey,
  'Google Maps Key': !!googleMapsKey
};

Object.entries(envTests).forEach(([name, passed]) => {
  console.log(`   ${passed ? '✅' : '❌'} ${name}: ${passed ? 'Found' : 'Missing'}`);
});

// Test 2: Database Connection
console.log('\n2️⃣ Testing Database Connection...');
async function testDatabase() {
  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data, error } = await supabase.from('tasks').select('count').limit(1);
    
    if (error) {
      console.log(`   ❌ Database Error: ${error.message}`);
      return false;
    }
    console.log('   ✅ Database connection successful');
    return true;
  } catch (err) {
    console.log(`   ❌ Database Error: ${err.message}`);
    return false;
  }
}

// Test 3: Tasks Table
console.log('\n3️⃣ Testing Tasks Table...');
async function testTasksTable() {
  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data, error } = await supabase.from('tasks').select('*').limit(5);
    
    if (error) {
      console.log(`   ❌ Tasks Error: ${error.message}`);
      return false;
    }
    
    console.log(`   ✅ Tasks table accessible (${data.length} tasks found)`);
    if (data.length > 0) {
      console.log(`   📋 Sample task: ${data[0].name}`);
    }
    return true;
  } catch (err) {
    console.log(`   ❌ Tasks Error: ${err.message}`);
    return false;
  }
}

// Test 4: Players Table
console.log('\n4️⃣ Testing Players Table...');
async function testPlayersTable() {
  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data, error } = await supabase.from('players').select('count').limit(1);
    
    if (error) {
      console.log(`   ❌ Players Error: ${error.message}`);
      return false;
    }
    console.log('   ✅ Players table accessible');
    return true;
  } catch (err) {
    console.log(`   ❌ Players Error: ${err.message}`);
    return false;
  }
}

// Test 5: Google Maps API
console.log('\n5️⃣ Testing Google Maps API...');
async function testGoogleMaps() {
  try {
    const response = await fetch(`https://maps.googleapis.com/maps/api/js?key=${googleMapsKey}&libraries=places`);
    if (response.ok) {
      console.log('   ✅ Google Maps API key is valid');
      return true;
    } else {
      console.log('   ❌ Google Maps API key is invalid');
      return false;
    }
  } catch (err) {
    console.log(`   ❌ Google Maps Error: ${err.message}`);
    return false;
  }
}

// Test 6: File Structure
console.log('\n6️⃣ Testing File Structure...');
const requiredFiles = [
  'app/page.js',
  'app/admin/page.js',
  'app/profile/page.js',
  'components/GoogleMapView.js',
  'components/AdminMapView.js',
  'lib/supabaseClient.js'
];

let fileTestsPassed = 0;
requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, '..', file));
  console.log(`   ${exists ? '✅' : '❌'} ${file}: ${exists ? 'Found' : 'Missing'}`);
  if (exists) fileTestsPassed++;
});

// Test 7: Next.js Configuration
console.log('\n7️⃣ Testing Next.js Configuration...');
const nextConfigExists = fs.existsSync(path.join(__dirname, '..', 'next.config.mjs'));
const packageJsonExists = fs.existsSync(path.join(__dirname, '..', 'package.json'));

console.log(`   ${nextConfigExists ? '✅' : '❌'} next.config.mjs: ${nextConfigExists ? 'Found' : 'Missing'}`);
console.log(`   ${packageJsonExists ? '✅' : '❌'} package.json: ${packageJsonExists ? 'Found' : 'Missing'}`);

// Run all tests
async function runAllTests() {
  const results = {
    env: Object.values(envTests).every(Boolean),
    database: await testDatabase(),
    tasks: await testTasksTable(),
    players: await testPlayersTable(),
    googleMaps: await testGoogleMaps(),
    files: fileTestsPassed === requiredFiles.length,
    nextjs: nextConfigExists && packageJsonExists
  };

  console.log('\n📊 Test Results Summary:');
  console.log('========================');
  
  Object.entries(results).forEach(([test, passed]) => {
    console.log(`${passed ? '✅' : '❌'} ${test.toUpperCase()}: ${passed ? 'PASS' : 'FAIL'}`);
  });

  const totalPassed = Object.values(results).filter(Boolean).length;
  const totalTests = Object.keys(results).length;
  
  console.log(`\n🎯 Overall Score: ${totalPassed}/${totalTests} tests passed`);
  
  if (totalPassed === totalTests) {
    console.log('🎉 All tests passed! Your app is ready to go!');
  } else {
    console.log('⚠️  Some tests failed. Check the issues above.');
  }

  // Quick fixes suggestions
  console.log('\n🔧 Quick Fixes:');
  if (!results.env) {
    console.log('   • Check your .env.local file has all required variables');
  }
  if (!results.database) {
    console.log('   • Check your Supabase connection and credentials');
  }
  if (!results.tasks) {
    console.log('   • Run the database setup script or check table permissions');
  }
  if (!results.googleMaps) {
    console.log('   • Verify your Google Maps API key and billing');
  }
  if (!results.files) {
    console.log('   • Check if all component files exist');
  }
}

// Run the tests
runAllTests().catch(console.error);

