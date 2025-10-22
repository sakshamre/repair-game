"use client";
import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import ContributionModal from "./ContributionModal";

export default function GoogleMapView() {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [markers, setMarkers] = useState([]); // To keep track of Google Maps markers
  const [contributionModal, setContributionModal] = useState({ isOpen: false, task: null });
  const [mapError, setMapError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [locationPermission, setLocationPermission] = useState(null);
  const [mapsInitialized, setMapsInitialized] = useState(false);

  useEffect(() => {
    fetchTasks();
    getUserLocation();
    initMap(); // Initialize map immediately
    const id = setInterval(fetchTasks, 15000);
    return () => clearInterval(id);
  }, []);

  async function getUserLocation() {
    if (!navigator.geolocation) {
      setLocationPermission('denied');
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
      setLocationPermission('granted');
    } catch (error) {
      console.error('Error getting location:', error);
      setLocationPermission('denied');
    }
  }

  useEffect(() => {
    if (!map) {
      initMap();
    }
  }, [tasks]);

  useEffect(() => {
    if (map && userLocation) {
      map.setCenter(userLocation);
      map.setZoom(16);
    }
  }, [map, userLocation]);

  async function fetchTasks() {
    try {
      const { data, error } = await supabase.from("tasks").select("*").order("created_at", { ascending: true });
      if (error) {
        console.error("Error fetching tasks:", error);
        if (error.code === 'PGRST116' || error.message.includes('relation "tasks" does not exist')) {
          setMapError("Tasks table not found. Please check your database setup.");
        }
      } else {
        setTasks(data || []);
      }
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  }

  async function initMap() {
    // Check if API key is available
    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
      console.warn("Google Maps API key not found. Please check your configuration.");
      return;
    }

    // Prevent multiple initializations
    if (mapsInitialized) {
      return;
    }

        try {
          // Load Google Maps API using the new functional API
          const { setOptions, importLibrary } = await import("@googlemaps/js-api-loader");
          
      if (!mapsInitialized) {
        setOptions({
          apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
          version: "weekly",
          libraries: ["places"]
        });
        setMapsInitialized(true);
      }

      const { Map } = await importLibrary("maps");
      const { InfoWindow } = await importLibrary("maps");

      // Create a google-like object for compatibility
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
          InfoWindow,
          Size: class {
            constructor(width, height) {
              this.width = width;
              this.height = height;
            }
          },
          Point: class {
            constructor(x, y) {
              this.x = x;
              this.y = y;
            }
          }
        }
      };

      // Use user location if available, otherwise default to Delhi
      const center = userLocation || { lat: 28.6139, lng: 77.2090 };
      
      const mapInstance = new google.maps.Map(mapRef.current, {
        center: center,
        zoom: userLocation ? 16 : 15,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }]
          }
        ]
      });

      setMap(mapInstance);
      addMarkers(mapInstance, google);
        } catch (error) {
          console.error("Error loading Google Maps:", error);
          // Map will continue to load, errors are logged for debugging
        }
  }

      function addMarkers(mapInstance, google) {
        // Clear existing markers
        markers.forEach(marker => marker.setMap(null));
        const newMarkers = [];

        tasks.forEach((task, index) => {
          // Create custom marker icon
          const markerIcon = {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="18" fill="${task.status === 'completed' ? '#16a34a' : 
                  task.status === 'in-progress' ? '#d97706' : '#2563eb'}" stroke="white" stroke-width="3"/>
                <text x="20" y="26" text-anchor="middle" fill="white" font-size="16" font-weight="bold">🔧</text>
              </svg>
            `),
            scaledSize: new google.maps.Size(40, 40),
            anchor: new google.maps.Point(20, 20)
          };

          const marker = new google.maps.Marker({
            position: { lat: task.lat, lng: task.lng },
            map: mapInstance,
            title: task.name,
            icon: markerIcon
          });

          // Add click listener for marker
          marker.addListener('click', () => {
            // Handle marker click
          });

          // Create LoftSmart-style info window content
          const progressPercentage = Math.round((task.current_points / task.required_points) * 100);
          const statusText = task.status === "completed" ? 
            "✅ Completed" : 
            `<button class="btn btn-primary" onclick="window.openContributionModal('${task.id}')" style="
              background: linear-gradient(135deg, #00FFFF, #FF00FF);
              color: white;
              border: none;
              border-radius: 0.75rem;
              padding: 0.75rem 1.5rem;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.2s ease;
              box-shadow: 0 0 15px rgba(0, 255, 255, 0.4);
              text-shadow: 0 0 5px rgba(255, 255, 255, 0.5);
            ">💎 Contribute</button>`;
          
          const infoWindowContent = `
            <div style="font-family: 'Outfit', 'Rubik', sans-serif; padding: 20px; min-width: 320px; color: #E5E7EB; background: rgba(15, 15, 26, 0.95); border-radius: 1rem; border: 1px solid #00FFFF; box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);">
              ${task.image_url ? `
                <div style="margin-bottom: 16px;">
                  <img src="${task.image_url}" alt="${task.name}" style="width: 100%; height: 160px; object-fit: cover; border-radius: 0.75rem; border: 1px solid #374151;">
                </div>
              ` : ''}
              <h3 style="margin: 0 0 12px 0; color: #00FFFF; font-size: 20px; font-weight: 600; text-shadow: 0 0 10px rgba(0, 255, 255, 0.5);">${task.name}</h3>
              <div style="margin-bottom: 12px; color: #9CA3AF; font-size: 14px; display: flex; align-items: center; gap: 0.5rem;">
                <span>📍</span>
                <span>${task.lat.toFixed(4)}, ${task.lng.toFixed(4)}</span>
              </div>
              <div style="margin-bottom: 16px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; color: #9CA3AF;">
                  <span>Progress</span>
                  <span style="font-weight: 600; color: #E5E7EB;">${task.current_points} / ${task.required_points} coins</span>
                </div>
                <div style="width: 100%; height: 8px; background: #374151; border-radius: 4px; overflow: hidden; position: relative; border: 1px solid #00FFFF;">
                  <div style="
                    width: ${progressPercentage}%; 
                    height: 100%; 
                    background: linear-gradient(90deg, ${task.status === 'completed' ? '#00FF00' : task.status === 'in-progress' ? '#FF00FF' : '#00FFFF'}, ${task.status === 'completed' ? '#00CC00' : task.status === 'in-progress' ? '#CC00CC' : '#00CCCC'}); 
                    border-radius: 4px;
                    transition: width 0.3s ease;
                    position: relative;
                    box-shadow: 0 0 10px ${task.status === 'completed' ? 'rgba(0, 255, 0, 0.5)' : task.status === 'in-progress' ? 'rgba(255, 0, 255, 0.5)' : 'rgba(0, 255, 255, 0.5)'};
                  "></div>
                </div>
                <div style="text-align: center; margin-top: 8px; font-size: 14px; font-weight: 600; color: #00FFFF; text-shadow: 0 0 5px rgba(0, 255, 255, 0.5);">
                  ${progressPercentage}% Complete
                </div>
              </div>
              <div style="margin-bottom: 16px;">
                <span style="
                  padding: 6px 12px; 
                  border-radius: 9999px; 
                  font-size: 12px; 
                  font-weight: 600; 
                  text-transform: uppercase;
                  letter-spacing: 0.05em;
                  background: ${task.status === 'completed' ? 'rgba(0, 255, 0, 0.2)' : task.status === 'in-progress' ? 'rgba(255, 0, 255, 0.2)' : 'rgba(0, 255, 255, 0.2)'}; 
                  color: ${task.status === 'completed' ? '#00FF00' : task.status === 'in-progress' ? '#FF00FF' : '#00FFFF'};
                  border: 1px solid ${task.status === 'completed' ? '#00FF00' : task.status === 'in-progress' ? '#FF00FF' : '#00FFFF'};
                  text-shadow: 0 0 5px ${task.status === 'completed' ? 'rgba(0, 255, 0, 0.5)' : task.status === 'in-progress' ? 'rgba(255, 0, 255, 0.5)' : 'rgba(0, 255, 255, 0.5)'};
                ">
                  ${task.status.toUpperCase()}
                </span>
              </div>
              ${statusText}
            </div>
          `;

      const infoWindow = new google.maps.InfoWindow({
        content: infoWindowContent,
      });

      marker.addListener("click", () => {
        infoWindow.open(mapInstance, marker);
      });
      newMarkers.push(marker);
    });
    setMarkers(newMarkers);
  }

      async function contribute(taskId, amount) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          alert("Please sign in via Profile first.");
          return;
        }

        const { data: player, error: pErr } = await supabase.from("players").select("*").eq("id", user.id).single();
        if (pErr || !player) {
          alert("Player row not found. Signup or login first.");
          return;
        }
        if (player.coins < amount) {
          alert("Not enough coins in wallet.");
          return;
        }

        const { error: e1 } = await supabase.from("players").update({ coins: player.coins - amount }).eq("id", user.id);
        if (e1) {
          alert("Error updating wallet: " + e1.message);
          return;
        }

        await supabase.from("contributions").insert({ player_id: user.id, task_id: taskId, amount: amount });

        const { data: task, error: tErr } = await supabase.from("tasks").select("*").eq("id", taskId).single();
        if (tErr || !task) {
          alert("Task not found.");
          return;
        }

        const newPoints = Number(task.current_points || 0) + amount;
        await supabase.from("tasks").update({
          current_points: newPoints,
          status: newPoints >= Number(task.required_points) ? "completed" : (newPoints > 0 ? "in-progress" : task.status)
        }).eq("id", taskId);

        // Refresh tasks to show updated progress
        await fetchTasks();
        
        // Show success message with animation
        alert(`🎉 Contribution of ${amount} coins recorded! Thank you for helping!`);
      }

      function openContributionModal(taskId) {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
          setContributionModal({ isOpen: true, task });
        }
      }

      function closeContributionModal() {
        setContributionModal({ isOpen: false, task: null });
      }

  // Make functions globally available for info window
  useEffect(() => {
    window.contributeToTask = contribute;
    window.openContributionModal = openContributionModal;
  }, [tasks]);

  return (
    <>
      <div className="map-container relative" style={{ height: "calc(100vh - 80px)" }}>
        <div ref={mapRef} style={{ height: "100%", width: "100%" }} />
        
        {/* Create Task Button */}
        <div className="absolute top-4 right-4 z-10">
          <a 
            href="/admin" 
            className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-glow-magenta flex items-center gap-2"
            style={{
              boxShadow: "0 0 20px rgba(0, 255, 255, 0.4)",
              textShadow: "0 0 5px rgba(255, 255, 255, 0.5)"
            }}
          >
            ➕ Create Task
          </a>
        </div>
        
        {/* Debug info */}

          {/* Map Error Message - Removed */}

          {/* Location Permission Request */}
          {locationPermission === 'denied' && (
            <div className="bg-surface/50 backdrop-blur-lg border border-primary/20 rounded-2xl shadow-lg shadow-black/20 fade-in" style={{
              position: "absolute",
              top: "10px",
              left: "10px",
              right: "10px",
              background: "rgba(15, 15, 26, 0.95)",
              border: "1px solid #FF00FF",
              padding: "1rem",
              borderRadius: "8px",
              zIndex: 1000,
              boxShadow: "0 0 20px rgba(255, 0, 255, 0.3)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <span style={{ fontSize: "1.25rem" }}>📍</span>
                <span style={{ fontWeight: "600", color: "#FF00FF", textShadow: "0 0 10px rgba(255, 0, 255, 0.5)" }}>Location Access Needed</span>
              </div>
              <p style={{ fontSize: "0.875rem", color: "#9CA3AF", marginBottom: "1rem" }}>
                To center the map on your location and show nearby tasks, please allow location access.
              </p>
              <button 
                onClick={getUserLocation}
                className="btn btn-primary"
                style={{ 
                  fontSize: "0.875rem", 
                  padding: "0.5rem 1rem",
                  background: "linear-gradient(135deg, #FF00FF, #6D28D9)",
                  border: "none",
                  borderRadius: "0.5rem",
                  color: "white",
                  cursor: "pointer",
                  boxShadow: "0 0 15px rgba(255, 0, 255, 0.4)"
                }}
              >
                📍 Allow Location Access
              </button>
            </div>
          )}

          {/* API Key Missing Message */}
          {!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY && !mapError && (
        <div className="bg-surface/50 backdrop-blur-lg border border-primary/20 rounded-2xl shadow-lg shadow-black/20 fade-in" style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          maxWidth: "500px",
          background: "rgba(15, 15, 26, 0.95)",
          border: "2px solid #00FFFF",
          boxShadow: "0 0 30px rgba(0, 255, 255, 0.4)"
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🗺️</div>
          <h3 style={{
            color: "#00FFFF",
            marginBottom: "1rem",
            fontSize: "1.5rem",
            textShadow: "0 0 10px rgba(0, 255, 255, 0.5)"
          }}>
            Google Maps Setup Required
          </h3>
          <p style={{ marginBottom: "1.5rem", color: "#9CA3AF" }}>
            To see the interactive map, you need to add your Google Maps API key:
          </p>
          <ol style={{ textAlign: "left", marginBottom: "1.5rem", color: "#9CA3AF" }}>
            <li>Get API key from <a href="https://console.cloud.google.com/" target="_blank" rel="noopener" style={{ color: "#00FFFF", textShadow: "0 0 5px rgba(0, 255, 255, 0.5)" }}>Google Cloud Console</a></li>
            <li>Add to your <code>.env.local</code> file:</li>
          </ol>
          <code style={{
            background: "#374151",
            padding: "1rem",
            borderRadius: "0.5rem",
            display: "block",
            marginBottom: "1.5rem",
            color: "#00FFFF",
            fontSize: "0.875rem",
            border: "1px solid #00FFFF",
            boxShadow: "0 0 10px rgba(0, 255, 255, 0.3)"
          }}>
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
          </code>
          <p style={{ fontSize: "0.875rem", color: "#9CA3AF" }}>
            Or use the <a href="/admin" style={{ color: "#00FFFF", textShadow: "0 0 5px rgba(0, 255, 255, 0.5)" }}>Admin Panel</a> to manage tasks without the map.
          </p>
        </div>
      )}

      {/* Tasks List Fallback - Hidden */}

      {/* No Tasks Message */}
      {process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY && tasks.length === 0 && (
        <div className="bg-surface/50 backdrop-blur-lg border border-primary/20 rounded-2xl shadow-lg shadow-black/20 fade-in" style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          background: "rgba(15, 15, 26, 0.95)",
          border: "2px solid #FF00FF",
          boxShadow: "0 0 30px rgba(255, 0, 255, 0.4)"
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📋</div>
          <h3 style={{
            color: "#FF00FF",
            marginBottom: "1rem",
            fontSize: "1.5rem",
            textShadow: "0 0 10px rgba(255, 0, 255, 0.5)"
          }}>
            No Tasks Available
          </h3>
          <p style={{ marginBottom: "1.5rem", color: "#9CA3AF" }}>
            Get started by adding some repair tasks to the map.
          </p>
          <a href="/admin" className="btn btn-primary" style={{
            background: "linear-gradient(135deg, #FF00FF, #6D28D9)",
            border: "none",
            borderRadius: "0.5rem",
            padding: "0.75rem 1.5rem",
            color: "white",
            textDecoration: "none",
            boxShadow: "0 0 15px rgba(255, 0, 255, 0.4)"
          }}>
            🔧 Add Tasks
          </a>
        </div>
      )}

        {/* Contribution Modal */}
        <ContributionModal
          isOpen={contributionModal.isOpen}
          onClose={closeContributionModal}
          task={contributionModal.task}
          onContribute={contribute}
        />
      </div>
      </>
    );
  }