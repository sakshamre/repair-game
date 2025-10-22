# 🗺️ Google Maps Setup Guide

## ✅ **What I've Done:**

1. **✅ Switched from Leaflet to Google Maps**
2. **✅ Created GoogleMapView component with custom markers**
3. **✅ Added admin panel to create tasks**
4. **✅ Removed Leaflet dependencies**

## 🔧 **Setup Steps:**

### **Step 1: Get Google Maps API Key**

1. **Go to** [Google Cloud Console](https://console.cloud.google.com/)
2. **Create a new project** or select existing
3. **Enable APIs:**
   - Go to "APIs & Services" → "Library"
   - Search for "Maps JavaScript API"
   - Click "Enable"
4. **Create API Key:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the API key

### **Step 2: Add API Key to Environment**

Add this line to your `.env.local` file:

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

### **Step 3: Restart Dev Server**

```bash
# Stop current server (Ctrl+C)
npm run dev
```

### **Step 4: Add Sample Tasks**

1. **Go to** `http://localhost:3002/admin`
2. **Click "Add 5 Sample Tasks"** button
3. **Or create custom tasks** with the form

## 🎯 **New Features:**

### **🗺️ Google Maps Benefits:**
- **Better performance** and smoother interactions
- **Professional appearance** with Google's styling
- **Better mobile support**
- **Custom markers** with your repair icon
- **Info windows** with task details and contribute buttons

### **🔧 Admin Panel:**
- **Add individual tasks** with custom coordinates
- **Quick setup** with sample tasks
- **Real-time task management**

### **📍 Task Markers:**
- **Custom repair icons** (using your `/public/rpa.png`)
- **Click markers** to see task details
- **Contribute directly** from the map
- **Status indicators** (open/in-progress/completed)

## 🧪 **Testing Flow:**

1. **Get Google Maps API key** (Step 1-2 above)
2. **Add to .env.local** (Step 2 above)
3. **Restart server** (Step 3 above)
4. **Go to** `http://localhost:3002/admin`
5. **Add sample tasks** (Step 4 above)
6. **Return to map** - you should see markers!
7. **Click markers** to contribute
8. **Play games** to earn coins
9. **Test the full flow**

## 🚨 **Troubleshooting:**

**No markers showing?**
- Check you have tasks in database (use admin panel)
- Verify Google Maps API key is correct
- Check browser console for errors

**Map not loading?**
- Ensure API key is in `.env.local`
- Restart dev server after adding API key
- Check Google Cloud Console for API restrictions

**Tasks not loading?**
- Use admin panel to add sample tasks
- Check Supabase database has tasks table
- Verify environment variables are correct

## 🎉 **You're All Set!**

Once you add the Google Maps API key, you'll have:
- ✅ Beautiful Google Maps interface
- ✅ Custom repair markers
- ✅ Task contribution system
- ✅ Admin panel for task management
- ✅ Full gamification flow

**Next:** Get your Google Maps API key and test it out! 🚀
