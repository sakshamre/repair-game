#!/usr/bin/env node

/**
 * Simple Test Runner
 * Run this anytime to check if everything is working
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Running Quick Tests...\n');

try {
  // Run the quick test suite
  execSync('node scripts/quick-test.js', { stdio: 'inherit' });
  
  console.log('\n✅ All tests passed! Your app is working correctly.');
  console.log('\n🎯 Next steps:');
  console.log('   • Run: npm run dev');
  console.log('   • Visit: http://localhost:3000');
  console.log('   • Check: http://localhost:3000/admin');
  console.log('   • Check: http://localhost:3000/profile');
  
} catch (error) {
  console.log('\n❌ Some tests failed. Here are quick fixes:');
  console.log('   • Check your .env.local file');
  console.log('   • Run: npm run fix:all');
  console.log('   • Restart: npm run dev');
}

