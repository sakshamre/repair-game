# Database Update for Image Support

## Add Image URL Column to Tasks Table

Run this SQL in your Supabase SQL Editor:

```sql
-- Add image_url column to tasks table
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Update existing tasks to have null image_url (optional)
UPDATE tasks SET image_url = NULL WHERE image_url IS NULL;
```

## Test the Update

After running the SQL:

1. Go to `http://localhost:3000/admin`
2. Try adding a new task with an image
3. Check if the image appears in the map markers
4. Verify the image shows in the task table view

## Features Added

✅ **Image Upload**: Upload images when creating tasks
✅ **Map Display**: Images show in Google Maps info windows  
✅ **Progress Display**: Shows current/total coins with progress bar
✅ **LoftSmart Style**: Clean card layout inspired by your reference
✅ **Google Maps Fix**: Updated to use correct API loader

## Next Steps

- Test the image upload functionality
- Check if images appear in map markers
- Verify progress bars work correctly
- Test the complete flow: Upload → Map → Contribute
