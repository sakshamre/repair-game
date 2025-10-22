# 🔧 Troubleshooting Guide

## **🗺️ Tasks Not Showing on Map**

### **Step 1: Check Console Logs**
Open your browser's developer console (F12) and look for these messages:
- `🔍 Fetching tasks from database...`
- `✅ Tasks loaded: X tasks found`
- `🗺️ Adding markers for X tasks`
- `📍 Adding marker 1: Task Name at lat, lng`

### **Step 2: Common Issues & Solutions**

#### **Issue: "Tasks table doesn't exist"**
**Solution:** Create the database tables in Supabase:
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

#### **Issue: "Google Maps API key not found"**
**Solution:** Add to your `.env.local` file:
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

#### **Issue: "No tasks found" but you added them**
**Solution:** 
1. Go to Admin Panel → "📋 View All Tasks"
2. Check if tasks are listed there
3. If not, try adding a new task

#### **Issue: Tasks exist but no markers**
**Solution:**
1. Check if Google Maps API key is valid
2. Check browser console for JavaScript errors
3. Verify tasks have valid lat/lng coordinates

### **Step 3: Debug Steps**

1. **Check Admin Panel:**
   - Go to `/admin`
   - Click "📋 View All Tasks"
   - Verify tasks are listed

2. **Check Database:**
   - Go to Supabase Dashboard
   - Check `tasks` table has data
   - Verify lat/lng values are valid numbers

3. **Check Environment:**
   - Verify `.env.local` has Google Maps API key
   - Restart dev server after adding API key

4. **Check Console:**
   - Look for error messages
   - Check if tasks are being fetched
   - Check if markers are being added

## **📋 New Admin Panel Features**

### **✅ Added Table View**
- **Toggle between views:** "➕ Add Tasks" and "📋 View All Tasks"
- **Comprehensive table** with:
  - Task name and ID
  - Status badges (open/in-progress/completed)
  - Progress bars with percentages
  - Location coordinates
  - Creation dates

### **✅ Enhanced Task Management**
- **Real-time updates** when adding tasks
- **Progress tracking** with visual bars
- **Status indicators** with color coding
- **Responsive design** for all screen sizes

## **🧪 Testing Flow**

1. **Add Tasks:**
   - Go to `/admin`
   - Add a new task or use "Add 5 Sample Tasks"
   - Switch to "📋 View All Tasks" to verify

2. **Check Map:**
   - Go to `/` (main map)
   - Look for markers on the map
   - Click markers to see task details

3. **Debug if Needed:**
   - Check browser console for logs
   - Verify database has tasks
   - Confirm Google Maps API key is set

## **🚨 Quick Fixes**

### **No markers showing?**
```bash
# 1. Check if you have Google Maps API key
echo $NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

# 2. Restart dev server
npm run dev

# 3. Check browser console for errors
```

### **Tasks not loading?**
```bash
# 1. Check Supabase connection
# 2. Verify tasks table exists
# 3. Check RLS policies allow access
```

### **Map not loading?**
```bash
# 1. Get Google Maps API key from console.cloud.google.com
# 2. Add to .env.local file
# 3. Restart dev server
```

## **📞 Still Having Issues?**

1. **Check the console logs** - they now provide detailed debugging info
2. **Verify your database setup** - make sure tables exist
3. **Test the admin panel** - use the table view to see all tasks
4. **Check your Google Maps API key** - make sure it's valid and enabled

The new debugging logs will help identify exactly where the issue is occurring! 🔍
