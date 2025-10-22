# 🗄️ Supabase Database Setup

## 🚨 **Current Issue:**
The `tasks` table doesn't exist in your Supabase database, causing all requests to timeout.

## 🔧 **Quick Fix:**

### **Step 1: Go to Supabase Dashboard**
1. Open your browser and go to [supabase.com](https://supabase.com)
2. Sign in to your account
3. Select your project: `evbipzazcsparwrfjajy`

### **Step 2: Open SQL Editor**
1. In the left sidebar, click **"SQL Editor"**
2. Click **"New query"**

### **Step 3: Create Tasks Table**
Copy and paste this SQL code:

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

### **Step 4: Run the SQL**
1. Click **"Run"** button
2. You should see: `Success. No rows returned`

### **Step 5: Create Players Table (Optional)**
If you also need the players table:

```sql
CREATE TABLE IF NOT EXISTS players (
  id uuid PRIMARY KEY,
  email text,
  username text,
  coins bigint DEFAULT 0,
  total_earned bigint DEFAULT 0
);
```

### **Step 6: Create Contributions Table (Optional)**
If you also need the contributions table:

```sql
CREATE TABLE IF NOT EXISTS contributions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id),
  task_id uuid REFERENCES tasks(id),
  amount int NOT NULL,
  created_at timestamp DEFAULT now()
);
```

## ✅ **Verify Setup:**

### **Test 1: Check Tables Exist**
1. Go to **"Table Editor"** in Supabase dashboard
2. You should see `tasks` table listed
3. Click on it to see the columns

### **Test 2: Test Your App**
1. Go back to `http://localhost:3000/admin`
2. Open browser console (F12)
3. You should see:
   ```
   🔍 Testing Supabase connection...
   ✅ Supabase connection working!
   📋 Loading tasks from database...
   ✅ Tasks loaded: 0 tasks found
   ```

### **Test 3: Add a Task**
1. Fill in task details in the admin panel
2. Click "Add Task"
3. Should work without timeout!

## 🎯 **Expected Results:**

- ✅ **No more timeouts** when adding tasks
- ✅ **Console shows** "Supabase connection working!"
- ✅ **Tasks can be added** successfully
- ✅ **Tasks appear** in the table view
- ✅ **Map markers show** on main page

## 🆘 **If Still Having Issues:**

### **Check 1: Environment Variables**
Verify your `.env.local` file has:
```env
NEXT_PUBLIC_SUPABASE_URL=https://evbipzazcsparwrfjajy.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### **Check 2: Supabase Project Status**
- Make sure your Supabase project is active
- Check if you have the correct API keys
- Verify the project URL matches your `.env.local`

### **Check 3: Database Permissions**
- Make sure your API key has read/write permissions
- Check if Row Level Security (RLS) is blocking requests

## 📱 **Next Steps:**

Once the database is set up:
1. **Test task addition** in admin panel
2. **Test map markers** on main page
3. **Test image upload** functionality
4. **Test contribution flow** from map markers

## 🔗 **Useful Links:**

- [Supabase Dashboard](https://supabase.com/dashboard)
- [Supabase SQL Editor](https://supabase.com/dashboard/project/evbipzazcsparwrfjajy/sql)
- [Supabase Table Editor](https://supabase.com/dashboard/project/evbipzazcsparwrfjajy/editor)
