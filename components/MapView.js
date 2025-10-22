// components/MapView.js
"use client";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

// fix default icon paths (if you want to use default icons)
// NOTE: If you use a custom icon (repair.png), this block is optional.
// import iconUrl from 'leaflet/dist/images/marker-icon.png';
// import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
// import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
// L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl });

// custom icon from /public/rpa.png
const repairIcon = new L.Icon({
  iconUrl: "/rpa.png",
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36],
});

export default function MapView() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
    const id = setInterval(fetchTasks, 15000);
    return () => clearInterval(id);
  }, []);

  async function fetchTasks() {
    const { data, error } = await supabase.from("tasks").select("*").order("created_at", { ascending: true });
    if (error) console.error("fetch tasks:", error);
    else setTasks(data || []);
  }

  async function contribute(task) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Please sign in via Profile first.");
    const amt = parseInt(prompt("How many coins to contribute?"), 10);
    if (!amt || amt <= 0) return;
    // validate player
    const { data: player, error: pErr } = await supabase.from("players").select("*").eq("id", user.id).single();
    if (pErr || !player) return alert("Player row not found. Signup or login first.");
    if (player.coins < amt) return alert("Not enough coins in wallet.");
    // update wallet
    const { error: e1 } = await supabase.from("players").update({ coins: player.coins - amt }).eq("id", user.id);
    if (e1) return alert("Error updating wallet: " + e1.message);
    // insert contribution
    await supabase.from("contributions").insert({ player_id: user.id, task_id: task.id, amount: amt });
    // update task progress
    const newPoints = Number(task.current_points || 0) + amt;
    await supabase.from("tasks").update({
      current_points: newPoints,
      status: newPoints >= Number(task.required_points) ? "completed" : (newPoints > 0 ? "in-progress" : task.status)
    }).eq("id", task.id);
    fetchTasks();
    alert("Contribution recorded — thanks!");
  }

  return (
    <div style={{ height: "80vh" }}>
      <MapContainer center={[28.6139, 77.2090]} zoom={15} style={{ height: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {tasks.map((t) => (
          <Marker key={t.id} position={[t.lat, t.lng]} icon={repairIcon}>
            <Popup>
              <b>{t.name}</b>
              <div>Required: {t.required_points}</div>
              <div>Progress: {t.current_points}</div>
              <div>Status: {t.status}</div>
              {t.status !== "completed" ? <button onClick={() => contribute(t)}>Contribute</button> : <div>✅ Completed</div>}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
