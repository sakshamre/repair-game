"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "../../lib/supabaseClient";
import Link from "next/link";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  useEffect(() => {
    checkUser();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        loadPlayer(session.user.id);
      } else {
        setPlayer(null);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user ?? null);
    if (session?.user) {
      await loadPlayer(session.user.id);
    }
    setLoading(false);
  }

  async function loadPlayer(userId) {
    const { data, error } = await supabase
      .from("players")
      .select("*")
      .eq("id", userId)
      .single();
    
    if (error && error.code === 'PGRST116') {
      // Player doesn't exist, create one
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      const { data: newPlayer, error: createError } = await supabase
        .from("players")
        .insert({
          id: userId,
          email: currentUser?.email,
          username: currentUser?.email?.split('@')[0] || 'Player',
          coins: 0,
          total_earned: 0
        })
        .select()
        .single();
      
      if (createError) {
        console.error("Error creating player:", createError);
      } else {
        setPlayer(newPlayer);
      }
    } else if (data) {
      setPlayer(data);
    }
  }

  async function handleAuth() {
    if (isSignUp) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) {
        alert("Error signing up: " + error.message);
      } else {
        alert("Check your email for verification link!");
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        alert("Error signing in: " + error.message);
      }
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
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

  if (user) {
    return (
      <div className="min-h-screen bg-cyber-bg p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-center mb-8 flex-wrap gap-4"
          >
            <div>
              <h1 className="text-5xl font-bold text-cyber-primary cyber-text-glow mb-2">
                👤 Profile
              </h1>
              <p className="text-cyber-text-muted text-lg">
                Your cyber-neon journey and achievements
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

          {/* Profile Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* User Info Card */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="cyber-card p-8 rounded-xl border border-cyber-primary/30"
            >
              <h2 className="text-2xl font-bold text-cyber-primary mb-6 flex items-center gap-3">
                <span>👤</span>
                User Information
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-cyber-border/50">
                  <span className="text-cyber-text-muted">Email:</span>
                  <span className="text-cyber-text font-semibold">{user.email}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-cyber-border/50">
                  <span className="text-cyber-text-muted">Username:</span>
                  <span className="text-cyber-text font-semibold">{player?.username || 'Loading...'}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-cyber-border/50">
                  <span className="text-cyber-text-muted">Status:</span>
                  <span className="text-green-400 font-semibold flex items-center gap-2">
                    <span>✅</span>
                    Active
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="cyber-card p-8 rounded-xl border border-cyber-accent/30"
            >
              <h2 className="text-2xl font-bold text-cyber-accent mb-6 flex items-center gap-3">
                <span>🏆</span>
                Achievements
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-cyber-border/50">
                  <span className="text-cyber-text-muted">Current Coins:</span>
                  <span className="text-cyber-primary font-bold text-xl flex items-center gap-2">
                    <span>💰</span>
                    {player?.coins || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-cyber-border/50">
                  <span className="text-cyber-text-muted">Total Earned:</span>
                  <span className="text-cyber-accent font-bold text-xl flex items-center gap-2">
                    <span>⚡</span>
                    {player?.total_earned || 0}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-cyber-text-muted">Level:</span>
                  <span className="text-cyber-accent-2 font-bold text-xl flex items-center gap-2">
                    <span>🚀</span>
                    {Math.floor((player?.total_earned || 0) / 100) + 1}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Actions */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={signOut}
              className="px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-red-500/25"
            >
              Sign Out
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center p-8">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="cyber-card p-8 rounded-xl border border-cyber-primary/30 max-w-md w-full"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyber-primary cyber-text-glow mb-2">
            {isSignUp ? "🚀 Sign Up" : "⚡ Sign In"}
          </h1>
          <p className="text-cyber-text-muted">
            {isSignUp ? "Join the cyber-neon revolution" : "Welcome back, cyber warrior"}
          </p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          <div>
            <label className="block text-cyber-text-muted mb-2 font-medium">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-cyber-bg border border-cyber-border rounded-lg text-cyber-text focus:border-cyber-primary focus:ring-2 focus:ring-cyber-primary/20 transition-all duration-200"
              placeholder="Enter your email"
            />
          </div>
          
          <div>
            <label className="block text-cyber-text-muted mb-2 font-medium">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-cyber-bg border border-cyber-border rounded-lg text-cyber-text focus:border-cyber-primary focus:ring-2 focus:ring-cyber-primary/20 transition-all duration-200"
              placeholder="Enter your password"
            />
          </div>

          {isSignUp && (
            <div>
              <label className="block text-cyber-text-muted mb-2 font-medium">Username:</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-cyber-bg border border-cyber-border rounded-lg text-cyber-text focus:border-cyber-primary focus:ring-2 focus:ring-cyber-primary/20 transition-all duration-200"
                placeholder="Choose a username"
              />
            </div>
          )}
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAuth}
            className="w-full px-6 py-3 bg-gradient-to-r from-cyber-primary to-cyber-accent text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyber-primary/25"
          >
            {isSignUp ? "🚀 Create Account" : "⚡ Sign In"}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsSignUp(!isSignUp)}
            className="w-full px-6 py-3 bg-transparent border border-cyber-primary text-cyber-primary rounded-lg font-semibold transition-all duration-200 hover:bg-cyber-primary/10"
          >
            {isSignUp ? "Already have an account? Sign In" : "Need an account? Sign Up"}
          </motion.button>
        </div>

        {/* Back to Map */}
        <div className="mt-6 text-center">
          <Link 
            href="/" 
            className="text-cyber-text-muted hover:text-cyber-primary transition-colors duration-200 text-sm"
          >
            ← Back to Map
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
