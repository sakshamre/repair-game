# Google Maps API Debug Guide

## Current Issues:
1. **ApiProjectMapError** - API key might be invalid or have restrictions
2. **NoApiKeys warning** - API key not being recognized

## Debug Steps:

### 1. Check API Key Validity
```bash
# Test if API key works
curl "https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=marker"
```

### 2. Verify API Key Restrictions
- Go to [Google Cloud Console](https://console.cloud.google.com/)
- Navigate to "APIs & Services" > "Credentials"
- Check if your API key has:
  - **Application restrictions**: Should be set to "HTTP referrers" with your domain
  - **API restrictions**: Should include "Maps JavaScript API"

### 3. Required APIs
Make sure these APIs are enabled:
- Maps JavaScript API
- Places API (if using places)
- Geocoding API (if using geocoding)

### 4. Test with Simple HTML
Create a test file to verify the API key works:

```html
<!DOCTYPE html>
<html>
<head>
    <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=marker"></script>
</head>
<body>
    <div id="map" style="height: 400px; width: 100%;"></div>
    <script>
        function initMap() {
            const map = new google.maps.Map(document.getElementById("map"), {
                center: { lat: 28.6139, lng: 77.2090 },
                zoom: 15,
            });
            
            new google.maps.marker.AdvancedMarkerElement({
                position: { lat: 28.6139, lng: 77.2090 },
                map: map,
                title: "Test Marker"
            });
        }
        initMap();
    </script>
</body>
</html>
```

### 5. Common Solutions:
1. **Regenerate API Key** - Create a new API key
2. **Remove Restrictions** - Temporarily remove all restrictions to test
3. **Check Billing** - Ensure billing is enabled for the project
4. **Update Libraries** - Use the latest marker library

### 6. Environment Variables
Make sure your `.env.local` has:
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

### 7. Restart Development Server
After updating the API key:
```bash
pkill -f "next dev"
npm run dev
```
