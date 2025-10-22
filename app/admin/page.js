"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../../lib/supabaseClient";
import Link from "next/link";
import dynamic from "next/dynamic";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    checkUser();
    loadTasks();
    getUserLocation();
  }, []);

  async function getUserLocation() {
    if (!navigator.geolocation) return;

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        });
      });

      setUserLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude
      });
    } catch (error) {
      console.error('Error getting location:', error);
    }
  }

  async function searchLocations(query) {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5&countrycodes=us`
      );
      const results = await response.json();
      setSearchResults(results);
    } catch (error) {
      console.error('Error searching locations:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }

  function handleLocationSelect(result) {
    const location = {
      lat: parseFloat(result.lat),
      lng: parseFloat(result.lon),
      address: result.display_name
    };
    setSelectedLocation(location);
    setSearchQuery(result.display_name);
    setSearchResults([]);
  }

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
      <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold text-primary animate-pulse-glow"
        >
          Loading...
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center p-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="max-w-md"
        >
          <Card className="p-8 text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="text-2xl font-bold text-primary mb-4">Access Denied</h2>
            <p className="text-text-secondary mb-6">You need to be logged in to access the admin panel.</p>
            <Link href="/profile">
              <Button>Sign In</Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#0f0f1a] text-white p-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-8 flex-wrap gap-4"
        >
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] via-[#FF00FF] to-[#6D28D9] mb-2">
              🔧 Admin Panel
            </h1>
            <p className="text-text-secondary text-lg">
              Manage community tasks and repairs
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/">
              <Button className="flex items-center gap-2">
                🗺️ Back to Map
              </Button>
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
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => setShowAddTask(!showAddTask)}
              variant="primary"
              size="lg"
              className="flex items-center gap-3"
            >
              <span>➕</span>
              {showAddTask ? "Cancel" : "Add New Task"}
            </Button>
          </motion.div>
        </motion.div>

        {/* Add Task Modal */}
        <Modal
          isOpen={showAddTask}
          onClose={() => setShowAddTask(false)}
          title="Add New Task"
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Title"
                value={newTask.title}
                onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                placeholder="Enter task title"
                required
              />

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Priority
                </label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                  className="w-full px-4 py-3 bg-background border border-primary/30 rounded-lg text-text-primary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <Input
              label="Description"
              value={newTask.description}
              onChange={(e) => setNewTask({...newTask, description: e.target.value})}
              placeholder="Enter task description"
              required
              multiline
              rows={4}
            />

            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Location Method
              </label>
              <div className="flex gap-6 mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="map"
                    checked={newTask.locationMethod === "map"}
                    onChange={(e) => setNewTask({...newTask, locationMethod: e.target.value})}
                    className="text-primary"
                  />
                  <span className="text-text-secondary">Drop Pin on Map</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="manual"
                    checked={newTask.locationMethod === "manual"}
                    onChange={(e) => setNewTask({...newTask, locationMethod: e.target.value})}
                    className="text-primary"
                  />
                  <span className="text-text-secondary">Search Address</span>
                </label>
              </div>

              {newTask.locationMethod === "manual" && (
                <div className="space-y-4">
                  <div className="relative">
                    <Input
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        searchLocations(e.target.value);
                      }}
                      placeholder="Search for location..."
                      className="w-full"
                    />
                    {isSearching && (
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                      </div>
                    )}
                  </div>

                  {searchResults.length > 0 && (
                    <Card className="max-h-48 overflow-y-auto">
                      <div className="space-y-2">
                        {searchResults.map((result, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => handleLocationSelect(result)}
                            className="p-3 hover:bg-primary/10 rounded-lg cursor-pointer"
                          >
                            <div className="text-sm text-text-primary font-medium">
                              {result.display_name}
                            </div>
                            <div className="text-xs text-text-secondary">
                              {result.type} • {result.importance}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </Card>
                  )}
                </div>
              )}

              {newTask.locationMethod === "map" && (
                <div className="h-64 border border-primary/30 rounded-lg overflow-hidden">
                  <AdminMapView
                    onLocationSelect={setSelectedLocation}
                    selectedLocation={selectedLocation}
                    centerLocation={userLocation}
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button
                variant="secondary"
                onClick={() => setShowAddTask(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={addTask}
                disabled={!newTask.title || !newTask.description}
              >
                Add Task
              </Button>
            </div>
          </div>
        </Modal>

        {/* Tasks List */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-[#181820]/70 backdrop-blur-xl border border-[#00FFFF]/20 rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-primary mb-6" style={{
            textShadow: "0 0 15px rgba(0, 255, 255, 0.5)"
          }}>
            Task Management
          </h2>

          {tasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-50">📋</div>
              <p className="text-text-secondary text-lg">No tasks yet. Add your first task above!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-6 bg-background/50 border border-primary/20 rounded-xl hover:border-primary/50 transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{task.title}</h3>
                      <p className="text-text-secondary mb-2">{task.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-text-secondary">
                          Priority: <span className={`font-semibold ${
                            task.priority === 'high' ? 'text-red-400' :
                            task.priority === 'medium' ? 'text-yellow-400' : 'text-green-400'
                          }`}>{task.priority}</span>
                        </span>
                        <span className="text-text-secondary">
                          Created: {new Date(task.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={task.status}
                        onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                        className="px-3 py-2 bg-background border border-primary/30 rounded-lg text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                      >
                        <option value="open">Open</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  {task.location && (
                    <div className="text-sm text-text-secondary">
                      <span className="font-medium">Location:</span> {task.location.address || 'Unknown'}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
