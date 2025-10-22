"use client";
import { useEffect, useRef, useState } from "react";

export default function AdminMapView({ onLocationSelect, selectedLocation, centerLocation }) {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [mapError, setMapError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    initMap();
    getUserLocation();
  }, []);

  useEffect(() => {
    if (map && selectedLocation) {
      updateMarker(selectedLocation);
    }
  }, [map, selectedLocation]);

  useEffect(() => {
    if (map && userLocation) {
      map.setCenter(userLocation);
      map.setZoom(16);
    }
  }, [map, userLocation]);

  async function getUserLocation() {
    if (!navigator.geolocation) {
      console.warn('Geolocation is not supported by this browser.');
      return;
    }

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        });
      });

      const location = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      
      setUserLocation(location);
    } catch (error) {
      console.error('Error getting location:', error);
    }
  }

  async function searchLocation(query) {
    if (!query.trim()) return;
    
    setIsSearching(true);
    try {
      // Using OpenStreetMap Nominatim for free geocoding
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&format=json&addressdetails=1`
      );
      const results = await response.json();
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  }

  function handleSearchResult(result) {
    const location = {
      lat: parseFloat(result.lat),
      lng: parseFloat(result.lon)
    };
    
    if (map) {
      map.setCenter(location);
      map.setZoom(16);
      updateMarker(location);
      onLocationSelect(location);
    }
    
    setSearchQuery(result.display_name);
    setSearchResults([]);
  }

  async function initMap() {
    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
      setMapError("Google Maps API key not found. Please check your configuration.");
      return;
    }

    try {
      const { setOptions, importLibrary } = await import("@googlemaps/js-api-loader");
      
      setOptions({
        apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
        version: "weekly",
        libraries: ["places"]
      });

      const { Map } = await importLibrary("maps");

      const google = {
        maps: {
          Map,
          Marker: class {
            constructor(options) {
              this.position = options.position;
              this.map = options.map;
              this.title = options.title;
              this.icon = options.icon;
              this.clickListeners = [];
            }
            addListener(event, callback) {
              this.clickListeners.push(callback);
            }
            setMap(map) {
              this.map = map;
            }
          },
          Size: (width, height) => ({ width, height }),
          Point: (x, y) => ({ x, y })
        }
      };

      // Use centerLocation if provided, otherwise user location, otherwise default to Delhi
      const center = centerLocation || userLocation || { lat: 28.6139, lng: 77.2090 };
      
      const mapInstance = new google.maps.Map(mapRef.current, {
        center: center,
        zoom: centerLocation || userLocation ? 16 : 15,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          }
        ]
      });

      // Add click listener to map
      mapInstance.addListener('click', (event) => {
        const location = {
          lat: event.latLng.lat(),
          lng: event.latLng.lng()
        };
        updateMarker(location);
        onLocationSelect(location);
      });

      setMap(mapInstance);
    } catch (error) {
      console.error("Error loading Google Maps:", error);
      setMapError("Failed to load Google Maps. Please check your internet connection.");
    }
  }

  function updateMarker(location) {
    if (!map) return;

    // Remove existing marker
    if (marker) {
      marker.setMap(null);
    }

    // Create custom marker icon
    const markerIcon = {
      url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" fill="#2563eb" stroke="white" stroke-width="3"/>
          <text x="20" y="26" text-anchor="middle" fill="white" font-size="16" font-weight="bold">📍</text>
        </svg>
      `),
      scaledSize: new google.maps.Size(40, 40),
      anchor: new google.maps.Point(20, 20)
    };

    const newMarker = new google.maps.Marker({
      position: location,
      map: map,
      title: "Selected Location",
      icon: markerIcon
    });

    setMarker(newMarker);
  }

  return (
    <div style={{ height: "400px", width: "100%", position: "relative" }}>
      <div ref={mapRef} style={{ height: "100%", width: "100%" }} />
      
      {mapError && (
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "var(--danger-50)",
          border: "1px solid var(--danger-200)",
          padding: "1rem",
          borderRadius: "8px",
          textAlign: "center"
        }}>
          <div style={{ color: "var(--danger-700)" }}>⚠️ {mapError}</div>
        </div>
      )}

      {/* Search Bar */}
      <div style={{
        position: "absolute",
        top: "10px",
        left: "10px",
        right: "10px",
        background: "rgba(255, 255, 255, 0.95)",
        padding: "0.75rem",
        borderRadius: "8px",
        border: "1px solid var(--border)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Search for an address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                searchLocation(searchQuery);
              }
            }}
            style={{
              flex: 1,
              padding: "0.5rem",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              fontSize: "0.875rem"
            }}
          />
          <button
            onClick={() => searchLocation(searchQuery)}
            disabled={isSearching}
            style={{
              padding: "0.5rem 1rem",
              background: "var(--primary-600)",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "0.875rem"
            }}
          >
            {isSearching ? "🔍" : "🔍"}
          </button>
          <button
            onClick={getUserLocation}
            style={{
              padding: "0.5rem",
              background: "var(--success-600)",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "0.875rem"
            }}
            title="Use my current location"
          >
            📍
          </button>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "white",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 1000,
            maxHeight: "200px",
            overflowY: "auto"
          }}>
            {searchResults.map((result, index) => (
              <div
                key={index}
                onClick={() => handleSearchResult(result)}
                style={{
                  padding: "0.75rem",
                  cursor: "pointer",
                  borderBottom: index < searchResults.length - 1 ? "1px solid var(--border)" : "none",
                  fontSize: "0.875rem"
                }}
                onMouseEnter={(e) => e.target.style.background = "var(--gray-50)"}
                onMouseLeave={(e) => e.target.style.background = "white"}
              >
                <div style={{ fontWeight: "600", marginBottom: "0.25rem" }}>
                  {result.display_name}
                </div>
                <div style={{ color: "var(--muted)", fontSize: "0.75rem" }}>
                  {result.lat}, {result.lon}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Instructions */}
      <div style={{
        position: "absolute",
        top: "70px",
        left: "10px",
        background: "rgba(255, 255, 255, 0.9)",
        padding: "0.5rem 1rem",
        borderRadius: "20px",
        fontSize: "0.875rem",
        color: "var(--gray-700)",
        border: "1px solid var(--border)"
      }}>
        📍 Click on the map to select location
      </div>

      {selectedLocation && (
        <div style={{
          position: "absolute",
          bottom: "10px",
          left: "10px",
          right: "10px",
          background: "rgba(255, 255, 255, 0.95)",
          padding: "0.75rem",
          borderRadius: "8px",
          fontSize: "0.875rem",
          border: "1px solid var(--border)"
        }}>
          <div style={{ fontWeight: "600", marginBottom: "0.25rem" }}>📍 Selected Location:</div>
          <div>Lat: {selectedLocation.lat.toFixed(6)}</div>
          <div>Lng: {selectedLocation.lng.toFixed(6)}</div>
        </div>
      )}
    </div>
  );
}
