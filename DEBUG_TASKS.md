# 🔍 Debug Tasks Not Being Added

## **Step 1: Check Admin Panel**

1. **Go to** `http://localhost:3002/admin`
2. **Open browser console** (F12 → Console tab)
3. **Look for these messages:**
   - `📋 Loading tasks from database...`
   - `✅ Tasks loaded: X tasks found`

## **Step 2: Try Adding a Task**

1. **Fill out the form:**
   - Task Name: "Test Task"
   - Keep default coordinates
   - Keep default points (100)
2. **Click "➕ Add Task"**
3. **Check console for:**
   - `🔧 Adding new task: {name: "Test Task", ...}`
   - `✅ Task added successfully: [...]`

## **Step 3: Check Database**

1. **Go to your Supabase Dashboard**
2. **Navigate to Table Editor**
3. **Check the `tasks` table**
4. **Look for your test task**

## **Step 4: Common Issues**

### **Issue: "Tasks table doesn't exist"**
**Solution:** Run this SQL in Supabase SQL Editor:
```sql
CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  required_points BIGINT NOT NULL,
  current_points BIGINT DEFAULT 0,
  status TEXT DEFAULT 'open',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### **Issue: "Permission denied"**
**Solution:** Check RLS (Row Level Security) policies in Supabase:
1. Go to Authentication → Policies
2. Make sure `tasks` table allows INSERT for authenticated users

### **Issue: "Network error"**
**Solution:** Check your `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
```

## **Step 5: Test the Flow**

1. **Add a task** via admin panel
2. **Check console logs** for success/error messages
3. **Switch to "📋 View All Tasks"** to see if it appears
4. **Go to map** to see if marker appears

## **Step 6: Debug Console Messages**

**✅ Success messages:**
- `📋 Loading tasks from database...`
- `✅ Tasks loaded: X tasks found`
- `🔧 Adding new task: {...}`
- `✅ Task added successfully: [...]`

**❌ Error messages:**
- `❌ Error loading tasks: ...`
- `❌ Error adding task: ...`
- `💥 Exception loading tasks: ...`

## **Quick Fixes**

### **If no console messages appear:**
- Check if JavaScript is enabled
- Try refreshing the page
- Check for JavaScript errors

### **If "Permission denied" error:**
- Check Supabase RLS policies
- Make sure you're authenticated
- Try disabling RLS temporarily for testing

### **If "Network error":**
- Check Supabase URL and key
- Check internet connection
- Verify Supabase project is active

## **Still Having Issues?**

1. **Share the console error messages** with me
2. **Check if tasks appear in Supabase dashboard**
3. **Try the sample tasks button** instead of manual entry
4. **Verify your database connection** is working

The debugging logs will show exactly where the process is failing! 🔍
