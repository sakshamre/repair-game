# 🖼️ Add Image Column to Tasks Table

## 🚨 **Current Issue:**
The `image_url` column is missing from your `tasks` table, causing task addition to fail.

## 🔧 **Quick Fix:**

### **Step 1: Go to Supabase SQL Editor**
1. Open [supabase.com](https://supabase.com) in your browser
2. Go to your project: `evbipzazcsparwrfjajy`
3. Click **"SQL Editor"** in the left sidebar
4. Click **"New query"**

### **Step 2: Add Image Column**
Copy and paste this SQL:

```sql
ALTER TABLE tasks ADD COLUMN image_url TEXT;
```

### **Step 3: Run the SQL**
1. Click **"Run"** button
2. You should see: `Success. No rows returned`

## ✅ **Verify the Fix:**

### **Test 1: Check Table Structure**
1. Go to **"Table Editor"** in Supabase dashboard
2. Click on the `tasks` table
3. You should see `image_url` column listed

### **Test 2: Test Your App**
1. Go back to `http://localhost:3000/admin`
2. Try adding a task with an image
3. Should work without errors!

## 🎯 **Expected Results:**

- ✅ **No more column errors** when adding tasks
- ✅ **Image upload works** in admin panel
- ✅ **Tasks can be added** with images
- ✅ **Images display** in map markers
- ✅ **Progress bars show** in info windows

## 📱 **Next Steps:**

Once the column is added:
1. **Test task addition** with images
2. **Test map markers** with images
3. **Test contribution flow** from map markers
4. **Test mini-games** for earning coins

## 🔗 **Useful Links:**

- [Supabase SQL Editor](https://supabase.com/dashboard/project/evbipzazcsparwrfjajy/sql)
- [Supabase Table Editor](https://supabase.com/dashboard/project/evbipzazcsparwrfjajy/editor)
