# 🔧 Debug Supabase Timeout Issue

## 🚨 **Current Problem:**
Task addition is timing out after 10 seconds, indicating Supabase connection issues.

## 🔍 **Debug Steps:**

### **1. Check Console Logs:**
Open browser console (F12) and look for:
- `🔗 Supabase URL:` - Should show your Supabase URL
- `🔑 Supabase Key exists:` - Should show `true`
- `🔍 Testing Supabase connection...` - Connection test results
- `📡 Supabase response:` - Database response

### **2. Common Issues & Solutions:**

#### **Issue A: Tasks Table Doesn't Exist**
**Symptoms:** Error `relation "tasks" does not exist`
**Solution:** Run this SQL in Supabase SQL Editor:
```sql
CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  lat double precision NOT NULL,
  lng double precision NOT NULL,
  required_points bigint NOT NULL,
  current_points bigint DEFAULT 0,
  status text DEFAULT 'open',
  image_url text,
  created_at timestamp DEFAULT now()
);
```

#### **Issue B: Wrong Environment Variables**
**Symptoms:** `Supabase URL: undefined` or `Supabase Key exists: false`
**Solution:** Check your `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### **Issue C: Network/Firewall Issues**
**Symptoms:** Connection test fails with network error
**Solution:** 
- Check internet connection
- Try accessing Supabase dashboard directly
- Check if firewall is blocking requests

#### **Issue D: Supabase Project Issues**
**Symptoms:** 401/403 errors
**Solution:**
- Verify API keys are correct
- Check if Supabase project is active
- Ensure RLS policies allow access

### **3. Quick Fixes:**

#### **Fix 1: Restart Development Server**
```bash
pkill -f "next dev"
npm run dev
```

#### **Fix 2: Clear Next.js Cache**
```bash
rm -rf .next
npm run dev
```

#### **Fix 3: Check Supabase Dashboard**
1. Go to your Supabase project dashboard
2. Check if project is active
3. Verify API keys match your `.env.local`
4. Check if `tasks` table exists in Table Editor

### **4. Test Database Connection:**

#### **Manual Test in Supabase Dashboard:**
1. Go to SQL Editor
2. Run: `SELECT * FROM tasks LIMIT 1;`
3. Should return empty result or existing tasks

#### **Test with Simple Query:**
The app now includes connection testing. Check console for:
- `✅ Supabase connection working!` - Connection OK
- `❌ Connection test failed:` - Connection issues

### **5. Expected Console Output:**

**✅ Working Connection:**
```
🔍 Testing Supabase connection...
🔍 Connection test result: { data: [...], error: null }
✅ Supabase connection working!
📋 Loading tasks from database...
📡 Supabase response: { data: [...], error: null }
✅ Tasks loaded: 0 tasks found
```

**❌ Broken Connection:**
```
🔍 Testing Supabase connection...
🔍 Connection test result: { data: null, error: {...} }
❌ Connection test failed: {...}
📋 Tasks table doesn't exist. Creating it now...
```

### **6. Next Steps:**

1. **Check console logs** for specific error messages
2. **Verify environment variables** are correct
3. **Create tasks table** if it doesn't exist
4. **Test connection** using the built-in test
5. **Try adding a task** again

## 🎯 **Success Indicators:**

- ✅ Console shows `✅ Supabase connection working!`
- ✅ No timeout errors when adding tasks
- ✅ Tasks appear in the table view
- ✅ Map markers show on main page

## 🆘 **If Still Stuck:**

1. **Share console logs** - Copy all console output
2. **Check Supabase dashboard** - Verify project status
3. **Test environment variables** - Ensure they're correct
4. **Try manual SQL** - Run queries directly in Supabase
