# 🔧 Fix Database Issue

## **🚨 Problem Identified**

The console shows:
```
❌ Error loading tasks: Object
Failed to load resource: the server responded with a status of 400
```

This means the `tasks` table doesn't exist in your Supabase database.

## **✅ Solution: Create Database Tables**

### **Step 1: Go to Supabase Dashboard**
1. Open your Supabase project dashboard
2. Go to **SQL Editor** (left sidebar)

### **Step 2: Run This SQL Code**
Copy and paste this entire SQL code into the SQL Editor:

```sql
-- Create players table
CREATE TABLE IF NOT EXISTS players (
  id UUID PRIMARY KEY,
  email TEXT,
  username TEXT,
  coins BIGINT DEFAULT 0,
  total_earned BIGINT DEFAULT 0
);

-- Create tasks table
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

-- Create contributions table
CREATE TABLE IF NOT EXISTS contributions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID REFERENCES players(id),
  task_id UUID REFERENCES tasks(id),
  amount INT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample tasks
INSERT INTO tasks (name, lat, lng, required_points) VALUES
('Fix Park Bench', 28.6139, 77.2090, 100),
('Repair Street Light', 28.6145, 77.2095, 150),
('Clean Playground', 28.6140, 77.2100, 75),
('Fix Sidewalk', 28.6142, 77.2085, 200),
('Plant Trees', 28.6148, 77.2105, 120);
```

### **Step 3: Click "Run"**
Click the **Run** button in the SQL Editor to execute the code.

### **Step 4: Verify Tables Created**
1. Go to **Table Editor** in Supabase
2. You should see 3 tables: `players`, `tasks`, `contributions`
3. Check the `tasks` table has 5 sample tasks

## **🧪 Test the Fix**

### **Step 1: Refresh Your App**
1. Go to `http://localhost:3002/admin`
2. Open browser console (F12)
3. You should now see:
   - `📋 Loading tasks from database...`
   - `✅ Tasks loaded: 5 tasks found`

### **Step 2: Check Table View**
1. Click "📋 View All Tasks" in admin panel
2. You should see 5 tasks listed in the table

### **Step 3: Check Map**
1. Go to `http://localhost:3002`
2. You should see markers on the map (if you have Google Maps API key)

## **🔍 If Still Having Issues**

### **Check RLS (Row Level Security)**
If you still get permission errors:

1. Go to **Authentication** → **Policies** in Supabase
2. Make sure the tables allow public access or authenticated user access
3. Or temporarily disable RLS for testing:
   ```sql
   ALTER TABLE tasks DISABLE ROW LEVEL SECURITY;
   ALTER TABLE players DISABLE ROW LEVEL SECURITY;
   ALTER TABLE contributions DISABLE ROW LEVEL SECURITY;
   ```

### **Verify Environment Variables**
Make sure your `.env.local` has:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## **🎉 Expected Result**

After running the SQL, you should see:
- ✅ **Admin panel loads** without errors
- ✅ **Console shows**: `✅ Tasks loaded: 5 tasks found`
- ✅ **Table view shows** 5 sample tasks
- ✅ **Map shows markers** (if Google Maps API key is set)

The 400 error should be completely resolved! 🚀
