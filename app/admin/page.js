"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "../../lib/supabaseClient";
import Link from "next/link";
import dynamic from "next/dynamic";

const AdminMapView = dynamic(() => import("../../components/AdminMapView"), { ssr: false });

export default function AdminPanel() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    location: "",
    locationMethod: "map", // "manual" or "map"
    priority: "medium"
  });
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    checkUser();
    loadTasks();
  }, []);

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user ?? null);
    setLoading(false);
  }

  async function loadTasks() {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (data) {
      setTasks(data);
    }
  }

  async function addTask() {
    if (!newTask.title || !newTask.description) {
      alert("Please fill in title and description");
      return;
    }

    let locationData = null;
    if (newTask.locationMethod === "map" && selectedLocation) {
      locationData = {
        lat: selectedLocation.lat,
        lng: selectedLocation.lng,
        address: selectedLocation.address
      };
    } else if (newTask.locationMethod === "manual" && newTask.location) {
      // For manual location, we'll just store the text
      locationData = { address: newTask.location };
    }

    const { data, error } = await supabase
      .from("tasks")
      .insert({
        title: newTask.title,
        description: newTask.description,
        location: locationData,
        priority: newTask.priority,
        status: "open"
      })
      .select()
      .single();

    if (error) {
      alert("Error adding task: " + error.message);
    } else {
      setTasks([data, ...tasks]);
      setNewTask({ title: "", description: "", location: "", locationMethod: "map", priority: "medium" });
      setSelectedLocation(null);
      setShowAddTask(false);
    }
  }

  async function updateTaskStatus(taskId, newStatus) {
    const { error } = await supabase
      .from("tasks")
      .update({ status: newStatus })
      .eq("id", taskId);

    if (error) {
      alert("Error updating task: " + error.message);
    } else {
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      ));
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cyber-bg flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="cyber-card p-8 rounded-xl border border-cyber-primary/30 text-center"
        >
          <div className="text-4xl mb-4">⚡</div>
          <div className="text-cyber-primary font-semibold">Loading...</div>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-cyber-bg flex items-center justify-center p-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="cyber-card p-8 rounded-xl border border-cyber-primary/30 text-center max-w-md"
        >
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-cyber-primary mb-4">Access Denied</h2>
          <p className="text-cyber-text-muted mb-6">You need to be logged in to access the admin panel.</p>
          <Link
            href="/profile"
            className="px-6 py-3 bg-gradient-to-r from-cyber-primary to-cyber-accent text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyber-primary/25"
          >
            Sign In
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cyber-bg p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-8 flex-wrap gap-4"
        >
          <div>
            <h1 className="text-5xl font-bold text-cyber-primary cyber-text-glow mb-2">
              🔧 Admin Panel
            </h1>
            <p className="text-cyber-text-muted text-lg">
              Manage community tasks and repairs
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/"
              className="px-6 py-3 bg-gradient-to-r from-cyber-primary to-cyber-accent text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2"
            >
              ← Back to Map
            </Link>
          </motion.div>
        </motion.div>

        {/* Add Task Button */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddTask(!showAddTask)}
            className="px-8 py-4 bg-gradient-to-r from-cyber-accent to-cyber-accent-2 text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyber-accent/25 flex items-center gap-3"
          >
            <span>➕</span>
            {showAddTask ? "Cancel" : "Add New Task"}
          </motion.button>
        </motion.div>

        {/* Add Task Form */}
        {showAddTask && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="cyber-card p-8 rounded-xl border border-cyber-primary/30 mb-8"
          >
            <h2 className="text-2xl font-bold text-cyber-primary mb-6">Add New Task</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-cyber-text-muted mb-2 font-medium">Title:</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  className="w-full px-4 py-3 bg-cyber-bg border border-cyber-border rounded-lg text-cyber-text focus:border-cyber-primary focus:ring-2 focus:ring-cyber-primary/20 transition-all duration-200"
                  placeholder="Enter task title"
                />
              </div>
              
              <div>
                <label className="block text-cyber-text-muted mb-2 font-medium">Priority:</label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                  className="w-full px-4 py-3 bg-cyber-bg border border-cyber-border rounded-lg text-cyber-text focus:border-cyber-primary focus:ring-2 focus:ring-cyber-primary/20 transition-all duration-200"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-cyber-text-muted mb-2 font-medium">Description:</label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                rows={4}
                className="w-full px-4 py-3 bg-cyber-bg border border-cyber-border rounded-lg text-cyber-text focus:border-cyber-primary focus:ring-2 focus:ring-cyber-primary/20 transition-all duration-200"
                placeholder="Enter task description"
              />
            </div>

            <div className="mt-6">
              <label className="block text-cyber-text-muted mb-2 font-medium">Location:</label>
              <div className="flex gap-4 mb-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="map"
                    checked={newTask.locationMethod === "map"}
                    onChange={(e) => setNewTask({...newTask, locationMethod: e.target.value})}
                    className="text-cyber-primary"
                  />
                  <span className="text-cyber-text">Drop Pin on Map</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="manual"
                    checked={newTask.locationMethod === "manual"}
                    onChange={(e) => setNewTask({...newTask, locationMethod: e.target.value})}
                    className="text-cyber-primary"
                  />
                  <span className="text-cyber-text">Enter Address</span>
                </label>
              </div>

              {newTask.locationMethod === "manual" && (
                <input
                  type="text"
                  value={newTask.location}
                  onChange={(e) => setNewTask({...newTask, location: e.target.value})}
                  className="w-full px-4 py-3 bg-cyber-bg border border-cyber-border rounded-lg text-cyber-text focus:border-cyber-primary focus:ring-2 focus:ring-cyber-primary/20 transition-all duration-200"
                  placeholder="Enter location address"
                />
              )}

              {newTask.locationMethod === "map" && (
                <div className="h-64 border border-cyber-border rounded-lg">
                  <AdminMapView 
                    onLocationSelect={setSelectedLocation}
                    selectedLocation={selectedLocation}
                  />
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAddTask(false)}
                className="px-6 py-3 bg-transparent border border-cyber-border text-cyber-text-muted rounded-lg font-semibold transition-all duration-200 hover:border-cyber-primary hover:text-cyber-primary"
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={addTask}
                className="px-6 py-3 bg-gradient-to-r from-cyber-primary to-cyber-accent text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyber-primary/25"
              >
                Add Task
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Tasks List */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="cyber-card p-8 rounded-xl border border-cyber-primary/30"
        >
          <h2 className="text-2xl font-bold text-cyber-primary mb-6">Task Management</h2>
          
          {tasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-50">📋</div>
              <p className="text-cyber-text-muted text-lg">No tasks yet. Add your first task above!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-6 bg-cyber-bg border border-cyber-border rounded-lg hover:border-cyber-primary/50 transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-cyber-primary mb-2">{task.title}</h3>
                      <p className="text-cyber-text-muted mb-2">{task.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-cyber-text-muted">
                          Priority: <span className={`font-semibold ${
                            task.priority === 'high' ? 'text-red-400' :
                            task.priority === 'medium' ? 'text-yellow-400' : 'text-green-400'
                          }`}>{task.priority}</span>
                        </span>
                        <span className="text-cyber-text-muted">
                          Created: {new Date(task.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <select
                        value={task.status}
                        onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                        className="px-3 py-2 bg-cyber-bg border border-cyber-border rounded-lg text-cyber-text focus:border-cyber-primary transition-all duration-200"
                      >
                        <option value="open">Open</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>
                  
                  {task.location && (
                    <div className="text-sm text-cyber-text-muted">
                      <span className="font-medium">Location:</span> {task.location.address || 'Unknown'}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
