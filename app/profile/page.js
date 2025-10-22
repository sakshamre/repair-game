"use client";
import { useState, useEffect } from "react";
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
    return <div style={{ padding: 20 }}>Loading...</div>;
  }

  if (user) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Profile</h2>
        <div style={{ marginBottom: 20 }}>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Username:</strong> {player?.username || 'Loading...'}</p>
          <p><strong>Coins:</strong> {player?.coins || 0}</p>
          <p><strong>Total Earned:</strong> {player?.total_earned || 0}</p>
        </div>
        <button onClick={signOut} style={{ padding: "8px 16px", marginRight: 10 }}>
          Sign Out
        </button>
        <Link href="/" style={{ padding: "8px 16px", background: "#007bff", color: "white", textDecoration: "none", borderRadius: "4px" }}>
          Back to Map
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: "0 auto" }}>
      <h2>{isSignUp ? "Sign Up" : "Sign In"}</h2>
      
      <div style={{ marginBottom: 15 }}>
        <label style={{ display: "block", marginBottom: 5 }}>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
        />
      </div>
      
      <div style={{ marginBottom: 15 }}>
        <label style={{ display: "block", marginBottom: 5 }}>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
        />
      </div>

      {isSignUp && (
        <div style={{ marginBottom: 15 }}>
          <label style={{ display: "block", marginBottom: 5 }}>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
          />
        </div>
      )}
      
      <button
        onClick={handleAuth}
        style={{ 
          width: "100%", 
          padding: 12, 
          background: "#007bff", 
          color: "white", 
          border: "none", 
          borderRadius: 4,
          marginBottom: 10,
          cursor: "pointer"
        }}
      >
        {isSignUp ? "Sign Up" : "Sign In"}
      </button>
      
      <button
        onClick={() => setIsSignUp(!isSignUp)}
        style={{ 
          width: "100%", 
          padding: 8, 
          background: "transparent", 
          color: "#007bff", 
          border: "1px solid #007bff", 
          borderRadius: 4,
          cursor: "pointer"
        }}
      >
        {isSignUp ? "Already have an account? Sign In" : "Need an account? Sign Up"}
      </button>
    </div>
  );
}
