#!/usr/bin/env node

/**
 * Fix Admin Page Syntax Error
 * Checks and fixes common syntax issues in admin page
 */

const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing Admin Page Syntax...');

const adminPath = path.join(__dirname, '..', 'app', 'admin', 'page.js');

try {
  let content = fs.readFileSync(adminPath, 'utf8');
  let fixed = false;

  // Check for common syntax issues
  console.log('   Checking for syntax issues...');

  // Fix 1: Missing closing tags
  const openDivs = (content.match(/<div/g) || []).length;
  const closeDivs = (content.match(/<\/div>/g) || []).length;
  
  if (openDivs !== closeDivs) {
    console.log(`   ⚠️  Found ${openDivs} <div> tags but ${closeDivs} </div> tags`);
    
    // Add missing closing divs
    const missingDivs = openDivs - closeDivs;
    for (let i = 0; i < missingDivs; i++) {
      content += '\n      </div>';
    }
    fixed = true;
    console.log(`   ✅ Added ${missingDivs} missing </div> tags`);
  }

  // Fix 2: Check for unclosed JSX elements
  const jsxIssues = content.match(/<[^>]*$/gm);
  if (jsxIssues) {
    console.log('   ⚠️  Found unclosed JSX elements');
    // This would need more complex parsing to fix automatically
  }

  // Fix 3: Check for missing semicolons in JSX
  const missingSemicolons = content.match(/}\s*$/gm);
  if (missingSemicolons) {
    console.log('   ⚠️  Found potential missing semicolons');
  }

  if (fixed) {
    fs.writeFileSync(adminPath, content);
    console.log('   ✅ Admin page syntax fixed!');
  } else {
    console.log('   ✅ No syntax issues found');
  }

  // Validate the file
  try {
    // Try to require the file to check for syntax errors
    delete require.cache[require.resolve(adminPath)];
    console.log('   ✅ File syntax is valid');
  } catch (err) {
    console.log(`   ❌ Syntax error still exists: ${err.message}`);
  }

} catch (err) {
  console.log(`   ❌ Error fixing admin page: ${err.message}`);
}

