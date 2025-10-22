"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import Link from "next/link";
import ImageUpload from "../../components/ImageUpload";
import AdminMapView from "../../components/AdminMapView";

export default function AdminPage() {
  const [newTask, setNewTask] = useState({
    name: "",
    lat: 28.6139,
    lng: 77.2090,
    required_points: 100,
    image_url: null
  });
  const [loading, setLoading] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [viewMode, setViewMode] = useState("add"); // "add" or "table"
  const [loadingTimeout, setLoadingTimeout] = useState(null);
  const [locationMethod, setLocationMethod] = useState("map"); // "manual" or "map"
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    testConnection();
    loadTasks();
  }, []);

  async function testConnection() {
    try {
      console.log("🔍 Testing Supabase connection...");
      
      // Use a simpler test that doesn't require the tasks table
      const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .limit(1);
      
      console.log("🔍 Connection test result:", { data, error });
      
      if (error) {
        console.error("❌ Connection test failed:", error);
        if (error.code === 'PGRST116' || error.message.includes('relation "tasks" does not exist')) {
          console.log("📋 Tasks table doesn't exist!");
          console.log("🔧 Please create the tasks table in your Supabase dashboard:");
          console.log(`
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
          `);
          return false;
        }
      } else {
        console.log("✅ Supabase connection working!");
        return true;
      }
    } catch (err) {
      console.error("💥 Connection test exception:", err);
      return false;
    }
  }

  async function createTasksTable() {
    console.log("🔧 Creating tasks table...");
    // This would need to be done via Supabase dashboard or SQL editor
    console.log("📋 Please run this SQL in your Supabase SQL editor:");
    console.log(`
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
    `);
  }

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (loadingTimeout) {
        clearTimeout(loadingTimeout);
      }
    };
  }, [loadingTimeout]);

  async function loadTasks() {
    try {
      console.log("📋 Loading tasks from database...");
      console.log("🔗 Supabase URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
      console.log("🔑 Supabase Key exists:", !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
      
      const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .order("created_at", { ascending: false });
      
      console.log("📡 Supabase response:", { data, error });
      
      if (error) {
        console.error("❌ Error loading tasks:", error);
        if (error.code === 'PGRST116' || error.message.includes('relation "tasks" does not exist')) {
          console.log("📋 Tasks table doesn't exist. Please create it using the SQL from SETUP.md");
        }
      } else {
        console.log("✅ Tasks loaded:", data?.length || 0, "tasks found");
        console.log("📋 Tasks data:", data);
        setTasks(data || []);
      }
    } catch (err) {
      console.error("💥 Exception loading tasks:", err);
    }
  }

  async function addTask() {
    if (!newTask.name.trim()) return alert("Please enter a task name");
    
    // Check for duplicate task names
    const existingTask = tasks.find(task => 
      task.name.toLowerCase().trim() === newTask.name.toLowerCase().trim()
    );
    
    if (existingTask) {
      alert("❌ A task with this name already exists. Please choose a different name.");
      return;
    }
    
    console.log("🔧 Adding new task:", newTask);
    setLoading(true);
    
    // Set a timeout to prevent infinite loading
    const timeout = setTimeout(() => {
      console.error("⏰ Task addition timed out");
      alert("Task addition timed out. Please try again.");
      setLoading(false);
    }, 10000); // 10 second timeout
    
    try {
      console.log("📡 Sending request to Supabase...");
      const { data, error } = await supabase
        .from('tasks')
        .insert([{
          name: newTask.name,
          lat: newTask.lat,
          lng: newTask.lng,
          required_points: newTask.required_points,
          current_points: 0,
          status: 'open',
          image_url: newTask.image_url
        }])
        .select();

      console.log("📡 Supabase response:", { data, error });
      clearTimeout(timeout); // Clear timeout on successful response

      if (error) {
        console.error("❌ Error adding task:", error);
        alert("Error adding task: " + error.message);
        setLoading(false);
        return;
      } else {
        console.log("✅ Task added successfully:", data);
        alert("✅ Task added successfully!");
        setNewTask({ name: "", lat: 28.6139, lng: 77.2090, required_points: 100, image_url: null });
        await loadTasks(); // Refresh tasks list
        setLoading(false);
      }
    } catch (err) {
      console.error("💥 Exception adding task:", err);
      alert("Error: " + err.message);
      clearTimeout(timeout);
      setLoading(false);
    }
  }

  async function addSampleTasks() {
    setLoading(true);
    try {
      const sampleTasks = [
        { name: "Fix Park Bench", lat: 28.6139, lng: 77.2090, required_points: 100 },
        { name: "Repair Street Light", lat: 28.6145, lng: 77.2095, required_points: 150 },
        { name: "Clean Playground", lat: 28.6140, lng: 77.2100, required_points: 75 },
        { name: "Fix Sidewalk", lat: 28.6142, lng: 77.2085, required_points: 200 },
        { name: "Plant Trees", lat: 28.6148, lng: 77.2105, required_points: 120 }
      ];

      const { error } = await supabase
        .from('tasks')
        .insert(sampleTasks.map(task => ({
          ...task,
          current_points: 0,
          status: 'open'
        })));

      if (error) {
        alert("Error adding sample tasks: " + error.message);
      } else {
        alert("✅ Sample tasks added successfully!");
        loadTasks(); // Refresh tasks list
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
    setLoading(false);
  }

  function getStatusBadge(status) {
    const statusClasses = {
      'open': 'status-open',
      'in-progress': 'status-in-progress', 
      'completed': 'status-completed'
    };
    return statusClasses[status] || 'status-open';
  }

  function getProgressPercentage(task) {
    return Math.round((task.current_points / task.required_points) * 100);
  }

  function handleLocationSelect(location) {
    setSelectedLocation(location);
    setNewTask(prev => ({
      ...prev,
      lat: location.lat,
      lng: location.lng
    }));
  }

  return (
        <div style={{
          padding: "2rem",
          maxWidth: "900px",
          margin: "0 auto",
          background: "var(--background)",
          minHeight: "100vh"
        }}>
      <div style={{ marginBottom: "2rem" }}>
        <Link href="/" className="btn btn-secondary">
          ← Back to Map
        </Link>
      </div>

      <div className="fade-in">
        <h1 style={{
          fontSize: "2.75rem",
          fontWeight: "700",
          color: "var(--foreground)",
          marginBottom: "0.75rem",
          background: "linear-gradient(135deg, var(--primary-600), var(--primary-700))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textAlign: "center"
        }}>
          🔧 Admin Panel
        </h1>
        <p className="text-muted" style={{ fontSize: "1.125rem", marginBottom: "2rem" }}>
          Manage repair tasks and community contributions
        </p>
        
        {/* View Mode Toggle */}
        <div style={{ 
          display: "flex", 
          gap: "0.5rem", 
          marginBottom: "2rem",
          background: "var(--gray-100)",
          padding: "0.25rem",
          borderRadius: "0.5rem",
          width: "fit-content"
        }}>
          <button
            onClick={() => setViewMode("add")}
            className="btn"
            style={{
              background: viewMode === "add" ? "var(--primary-600)" : "transparent",
              color: viewMode === "add" ? "white" : "var(--gray-700)",
              border: "none",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem"
            }}
          >
            ➕ Add Tasks
          </button>
          <button
            onClick={() => setViewMode("table")}
            className="btn"
            style={{
              background: viewMode === "table" ? "var(--primary-600)" : "transparent",
              color: viewMode === "table" ? "white" : "var(--gray-700)",
              border: "none",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem"
            }}
          >
            📋 View All Tasks
          </button>
        </div>
      </div>
      
      {viewMode === "add" && (
        <>
          <div className="card fade-in" style={{ marginBottom: "2rem" }}>
            <h3 style={{ marginBottom: "1.5rem", color: "var(--foreground)" }}>Add New Task</h3>
            
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ 
                display: "block", 
                marginBottom: "0.5rem", 
                fontWeight: "600",
                color: "var(--foreground)"
              }}>
                Task Name
              </label>
              <input
                type="text"
                value={newTask.name}
                onChange={(e) => setNewTask({...newTask, name: e.target.value})}
                placeholder="e.g., Fix Park Bench"
                style={{
                  borderColor: newTask.name && tasks.find(task => 
                    task.name.toLowerCase().trim() === newTask.name.toLowerCase().trim()
                  ) ? "var(--danger-500)" : undefined
                }}
              />
              {newTask.name && tasks.find(task => 
                task.name.toLowerCase().trim() === newTask.name.toLowerCase().trim()
              ) && (
                <p style={{ 
                  color: "var(--danger-600)", 
                  fontSize: "0.875rem", 
                  marginTop: "0.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.25rem"
                }}>
                  ⚠️ A task with this name already exists
                </p>
              )}
            </div>
            
            {/* Location Selection */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ 
                display: "block", 
                marginBottom: "0.5rem", 
                fontWeight: "600",
                color: "var(--foreground)"
              }}>
                Location
              </label>
              <div style={{ 
                display: "flex", 
                gap: "0.5rem", 
                marginBottom: "1rem",
                background: "var(--gray-100)",
                padding: "0.25rem",
                borderRadius: "0.5rem",
                width: "fit-content"
              }}>
                <button
                  type="button"
                  onClick={() => setLocationMethod("manual")}
                  style={{
                    background: locationMethod === "manual" ? "var(--primary-600)" : "transparent",
                    color: locationMethod === "manual" ? "white" : "var(--gray-700)",
                    border: "none",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.375rem",
                    cursor: "pointer"
                  }}
                >
                  📝 Manual Entry
                </button>
                <button
                  type="button"
                  onClick={() => setLocationMethod("map")}
                  style={{
                    background: locationMethod === "map" ? "var(--primary-600)" : "transparent",
                    color: locationMethod === "map" ? "white" : "var(--gray-700)",
                    border: "none",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.375rem",
                    cursor: "pointer"
                  }}
                >
                  📍 Drop Pin on Map
                </button>
              </div>
            </div>

            {locationMethod === "manual" ? (
              <div style={{ 
                display: "grid", 
                gridTemplateColumns: "1fr 1fr", 
                gap: "1rem", 
                marginBottom: "1.5rem" 
              }}>
                <div>
                  <label style={{ 
                    display: "block", 
                    marginBottom: "0.5rem", 
                    fontWeight: "600",
                    color: "var(--foreground)"
                  }}>
                    Latitude
                  </label>
                  <input
                    type="number"
                    step="0.000001"
                    value={newTask.lat}
                    onChange={(e) => setNewTask({...newTask, lat: parseFloat(e.target.value)})}
                  />
                </div>
                <div>
                  <label style={{ 
                    display: "block", 
                    marginBottom: "0.5rem", 
                    fontWeight: "600",
                    color: "var(--foreground)"
                  }}>
                    Longitude
                  </label>
                  <input
                    type="number"
                    step="0.000001"
                    value={newTask.lng}
                    onChange={(e) => setNewTask({...newTask, lng: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
            ) : (
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ 
                  display: "block", 
                  marginBottom: "0.5rem", 
                  fontWeight: "600",
                  color: "var(--foreground)"
                }}>
                  Select Location on Map
                </label>
                <AdminMapView 
                  onLocationSelect={handleLocationSelect}
                  selectedLocation={selectedLocation}
                />
              </div>
            )}
            
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ 
                display: "block", 
                marginBottom: "0.5rem", 
                fontWeight: "600",
                color: "var(--foreground)"
              }}>
                Required Points
              </label>
              <input
                type="number"
                value={newTask.required_points}
                onChange={(e) => setNewTask({...newTask, required_points: parseInt(e.target.value)})}
              />
            </div>

            <ImageUpload
              onImageSelect={(imageUrl) => setNewTask({...newTask, image_url: imageUrl})}
              currentImage={newTask.image_url}
              disabled={loading}
            />
            
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                onClick={addTask}
                disabled={loading || (newTask.name && tasks.find(task => 
                  task.name.toLowerCase().trim() === newTask.name.toLowerCase().trim()
                ))}
                className="btn btn-success"
                style={{ 
                  flex: 1,
                  opacity: (newTask.name && tasks.find(task => 
                    task.name.toLowerCase().trim() === newTask.name.toLowerCase().trim()
                  )) ? 0.5 : 1
                }}
              >
                {loading ? "Adding..." : "➕ Add Task"}
              </button>
              {loading && (
                <button
                  onClick={() => {
                    setLoading(false);
                    console.log("🔄 Loading state manually reset");
                  }}
                  className="btn btn-secondary"
                  style={{ padding: "0.5rem 1rem" }}
                >
                  🔄 Reset
                </button>
              )}
            </div>
          </div>

          <div className="card fade-in" style={{ 
            background: "linear-gradient(135deg, var(--primary-50), var(--primary-100))",
            border: "1px solid var(--primary-200)"
          }}>
            <h3 style={{ 
              marginBottom: "1rem", 
              color: "var(--primary-800)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              ⚡ Quick Setup
            </h3>
            <p className="text-muted" style={{ marginBottom: "1.5rem" }}>
              Add sample tasks to get started quickly with realistic repair scenarios:
            </p>
            <button
              onClick={addSampleTasks}
              disabled={loading}
              className="btn btn-primary"
              style={{ width: "100%" }}
            >
              {loading ? "Adding..." : "🚀 Add 5 Sample Tasks"}
            </button>
          </div>
        </>
      )}

      {viewMode === "table" && (
        <div className="card fade-in">
          <h3 style={{ marginBottom: "1.5rem", color: "var(--foreground)" }}>
            📋 All Tasks ({tasks.length})
          </h3>
          
          {tasks.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "var(--muted)" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📝</div>
              <p>No tasks found. Add some tasks to get started!</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ 
                width: "100%", 
                borderCollapse: "collapse",
                fontSize: "0.875rem"
              }}>
                <thead>
                  <tr style={{ 
                    background: "var(--gray-50)",
                    borderBottom: "2px solid var(--border)"
                  }}>
                    <th style={{ 
                      padding: "1rem", 
                      textAlign: "left", 
                      fontWeight: "600",
                      color: "var(--gray-700)"
                    }}>Task</th>
                    <th style={{ 
                      padding: "1rem", 
                      textAlign: "left", 
                      fontWeight: "600",
                      color: "var(--gray-700)"
                    }}>Status</th>
                    <th style={{ 
                      padding: "1rem", 
                      textAlign: "left", 
                      fontWeight: "600",
                      color: "var(--gray-700)"
                    }}>Progress</th>
                    <th style={{ 
                      padding: "1rem", 
                      textAlign: "left", 
                      fontWeight: "600",
                      color: "var(--gray-700)"
                    }}>Location</th>
                    <th style={{ 
                      padding: "1rem", 
                      textAlign: "left", 
                      fontWeight: "600",
                      color: "var(--gray-700)"
                    }}>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id} style={{ 
                      borderBottom: "1px solid var(--border)",
                      transition: "background 0.2s ease"
                    }}>
                      <td style={{ padding: "1rem" }}>
                        <div style={{ display: "flex", gap: "0.75rem" }}>
                          {task.image_url && (
                            <img 
                              src={task.image_url} 
                              alt={task.name}
                              style={{
                                width: "60px",
                                height: "45px",
                                objectFit: "cover",
                                borderRadius: "6px",
                                border: "1px solid var(--border)"
                              }}
                            />
                          )}
                          <div>
                            <div style={{ fontWeight: "600", marginBottom: "0.25rem" }}>
                              {task.name}
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                              ID: {task.id.slice(0, 8)}...
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <span className={`status-badge ${getStatusBadge(task.status)}`}>
                          {task.status}
                        </span>
                      </td>
                      <td style={{ padding: "1rem" }}>
                        <div style={{ marginBottom: "0.5rem" }}>
                          <div style={{ 
                            display: "flex", 
                            justifyContent: "space-between",
                            fontSize: "0.75rem",
                            color: "var(--muted)",
                            marginBottom: "0.25rem"
                          }}>
                            <span>{task.current_points} / {task.required_points}</span>
                            <span>{getProgressPercentage(task)}%</span>
                          </div>
                          <div style={{
                            width: "100%",
                            height: "4px",
                            background: "var(--gray-200)",
                            borderRadius: "2px",
                            overflow: "hidden"
                          }}>
                            <div style={{
                              width: `${getProgressPercentage(task)}%`,
                              height: "100%",
                              background: task.status === "completed" 
                                ? "var(--success-500)" 
                                : task.status === "in-progress"
                                ? "var(--warning-500)"
                                : "var(--primary-500)",
                              transition: "width 0.3s ease"
                            }} />
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "1rem", fontSize: "0.75rem", color: "var(--muted)" }}>
                        <div>Lat: {task.lat.toFixed(4)}</div>
                        <div>Lng: {task.lng.toFixed(4)}</div>
                      </td>
                      <td style={{ padding: "1rem", fontSize: "0.75rem", color: "var(--muted)" }}>
                        {new Date(task.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}