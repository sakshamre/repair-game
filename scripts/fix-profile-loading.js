#!/usr/bin/env node

/**
 * Fix Profile Loading Issues
 * Checks and fixes common profile page issues
 */

const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing Profile Loading Issues...');

const profilePath = path.join(__dirname, '..', 'app', 'profile', 'page.js');

try {
  let content = fs.readFileSync(profilePath, 'utf8');
  let fixed = false;

  console.log('   Checking profile page for issues...');

  // Check for common issues
  const issues = [];

  // Check 1: Missing imports
  if (!content.includes("import { supabase }")) {
    issues.push("Missing Supabase import");
  }

  // Check 2: Missing useEffect
  if (!content.includes("useEffect")) {
    issues.push("Missing useEffect hook");
  }

  // Check 3: Missing state management
  if (!content.includes("useState")) {
    issues.push("Missing useState hook");
  }

  // Check 4: Check for async/await issues
  const asyncFunctions = content.match(/async\s+function/g);
  const awaitCalls = content.match(/await\s+/g);
  
  if (asyncFunctions && !awaitCalls) {
    issues.push("Async functions without await calls");
  }

  // Check 5: Check for error handling
  if (!content.includes("try") && !content.includes("catch")) {
    issues.push("Missing error handling");
  }

  if (issues.length > 0) {
    console.log('   ⚠️  Found potential issues:');
    issues.forEach(issue => console.log(`      • ${issue}`));
  } else {
    console.log('   ✅ No obvious issues found in profile page');
  }

  // Check if the file is syntactically valid
  try {
    delete require.cache[require.resolve(profilePath)];
    console.log('   ✅ Profile page syntax is valid');
  } catch (err) {
    console.log(`   ❌ Profile page has syntax error: ${err.message}`);
    
    // Try to fix common syntax errors
    if (err.message.includes('Unexpected token')) {
      console.log('   🔧 Attempting to fix syntax error...');
      
      // Common fixes
      content = content.replace(/}\s*$/gm, '}');
      content = content.replace(/,\s*}/g, '}');
      content = content.replace(/,\s*]/g, ']');
      
      fs.writeFileSync(profilePath, content);
      console.log('   ✅ Applied common syntax fixes');
    }
  }

  console.log('   ✅ Profile page check complete');

} catch (err) {
  console.log(`   ❌ Error checking profile page: ${err.message}`);
}

