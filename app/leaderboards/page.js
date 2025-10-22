"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import Link from "next/link";

export default function Leaderboards() {
  const [globalLeaders, setGlobalLeaders] = useState([]);
  const [taskLeaders, setTaskLeaders] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGlobalLeaders();
    loadTasks();
  }, []);

  async function loadGlobalLeaders() {
    const { data, error } = await supabase
      .from("players")
      .select("username, total_earned, coins")
      .order("total_earned", { ascending: false })
      .limit(10);
    
    if (error) {
      console.error("Error loading global leaders:", error);
    } else {
      setGlobalLeaders(data || []);
    }
  }

  async function loadTasks() {
    const { data, error } = await supabase
      .from("tasks")
      .select("id, name, status")
      .order("created_at", { ascending: false });
    
    if (error) {
      console.error("Error loading tasks:", error);
    } else {
      setTasks(data || []);
    }
    setLoading(false);
  }

  async function loadTaskLeaders(taskId) {
    const { data, error } = await supabase
      .from("contributions")
      .select(`
        amount,
        created_at,
        players!inner(username)
      `)
      .eq("task_id", taskId)
      .order("amount", { ascending: false })
      .limit(10);
    
    if (error) {
      console.error("Error loading task leaders:", error);
    } else {
      setTaskLeaders(data || []);
    }
  }

  function handleTaskSelect(task) {
    setSelectedTask(task);
    loadTaskLeaders(task.id);
  }

  if (loading) {
    return <div style={{ padding: 20 }}>Loading...</div>;
  }

  return (
    <div style={{ 
      padding: "2rem", 
      maxWidth: "1200px", 
      margin: "0 auto",
      background: "var(--background)",
      minHeight: "100vh"
    }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "2rem",
        flexWrap: "wrap",
        gap: "1rem"
      }}>
        <div>
          <h1 style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "var(--foreground)",
            marginBottom: "0.5rem",
            background: "linear-gradient(135deg, var(--primary-600), var(--primary-700))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            🏆 Leaderboards
          </h1>
          <p style={{ 
            color: "var(--muted)", 
            fontSize: "1.125rem",
            margin: 0
          }}>
            Top contributors and community champions
          </p>
        </div>
        <Link 
          href="/" 
          style={{ 
            padding: "0.75rem 1.5rem", 
            background: "var(--primary-600)", 
            color: "white", 
            textDecoration: "none", 
            borderRadius: "0.5rem",
            fontWeight: "600",
            transition: "all 0.2s ease",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
          onMouseEnter={(e) => e.target.style.background = "var(--primary-700)"}
          onMouseLeave={(e) => e.target.style.background = "var(--primary-600)"}
        >
          ← Back to Map
        </Link>
      </div>

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", 
        gap: "2rem",
        marginBottom: "2rem"
      }}>
        {/* Global Leaderboard */}
        <div className="card fade-in" style={{ 
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "1rem",
          padding: "1.5rem",
          boxShadow: "var(--shadow-sm)"
        }}>
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "0.75rem", 
            marginBottom: "1.5rem" 
          }}>
            <div style={{ fontSize: "2rem" }}>🏆</div>
            <div>
              <h3 style={{ 
                margin: 0, 
                fontSize: "1.5rem", 
                fontWeight: "700", 
                color: "var(--foreground)" 
              }}>
                Global Champions
              </h3>
              <p style={{ 
                margin: 0, 
                color: "var(--muted)", 
                fontSize: "0.875rem" 
              }}>
                Top contributors by total earned
              </p>
            </div>
          </div>
          
          {globalLeaders.length === 0 ? (
            <div style={{ 
              textAlign: "center", 
              padding: "2rem", 
              color: "var(--muted)" 
            }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>👥</div>
              <p>No players yet</p>
              <p style={{ fontSize: "0.875rem" }}>Be the first to contribute!</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {globalLeaders.map((player, index) => {
                const isTopThree = index < 3;
                const rankColors = {
                  0: { bg: "var(--warning-100)", border: "var(--warning-300)", text: "var(--warning-800)", icon: "🥇" },
                  1: { bg: "var(--gray-100)", border: "var(--gray-300)", text: "var(--gray-800)", icon: "🥈" },
                  2: { bg: "var(--orange-100)", border: "var(--orange-300)", text: "var(--orange-800)", icon: "🥉" }
                };
                const rankStyle = isTopThree ? rankColors[index] : { 
                  bg: "var(--gray-50)", 
                  border: "var(--border)", 
                  text: "var(--foreground)",
                  icon: `#${index + 1}`
                };
                
                return (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: isTopThree ? "1rem" : "0.75rem",
                      background: rankStyle.bg,
                      border: `2px solid ${rankStyle.border}`,
                      borderRadius: "0.75rem",
                      transition: "all 0.2s ease",
                      transform: isTopThree ? "scale(1.02)" : "scale(1)",
                      boxShadow: isTopThree ? "var(--shadow-md)" : "var(--shadow-sm)"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.02)";
                      e.target.style.boxShadow = "var(--shadow-lg)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = isTopThree ? "scale(1.02)" : "scale(1)";
                      e.target.style.boxShadow = isTopThree ? "var(--shadow-md)" : "var(--shadow-sm)";
                    }}
                  >
                    <div style={{
                      fontSize: isTopThree ? "1.5rem" : "1.25rem",
                      fontWeight: "700",
                      color: rankStyle.text,
                      minWidth: "2rem",
                      textAlign: "center"
                    }}>
                      {rankStyle.icon}
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: isTopThree ? "1.125rem" : "1rem",
                        fontWeight: "600",
                        color: rankStyle.text,
                        marginBottom: "0.25rem"
                      }}>
                        {player.username}
                      </div>
                      <div style={{
                        fontSize: "0.875rem",
                        color: "var(--muted)",
                        display: "flex",
                        gap: "1rem",
                        flexWrap: "wrap"
                      }}>
                        <span>💰 {player.total_earned} earned</span>
                        <span>💳 {player.coins} wallet</span>
                      </div>
                    </div>
                    
                    {isTopThree && (
                      <div style={{
                        fontSize: "0.75rem",
                        fontWeight: "600",
                        color: rankStyle.text,
                        background: rankStyle.border,
                        padding: "0.25rem 0.5rem",
                        borderRadius: "0.375rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em"
                      }}>
                        {index === 0 ? "Champion" : index === 1 ? "Runner-up" : "Third Place"}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Task Leaderboard */}
        <div className="card fade-in" style={{ 
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "1rem",
          padding: "1.5rem",
          boxShadow: "var(--shadow-sm)"
        }}>
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "0.75rem", 
            marginBottom: "1.5rem" 
          }}>
            <div style={{ fontSize: "2rem" }}>🎯</div>
            <div>
              <h3 style={{ 
                margin: 0, 
                fontSize: "1.5rem", 
                fontWeight: "700", 
                color: "var(--foreground)" 
              }}>
                Task Contributors
              </h3>
              <p style={{ 
                margin: 0, 
                color: "var(--muted)", 
                fontSize: "0.875rem" 
              }}>
                Top contributors for specific tasks
              </p>
            </div>
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "0.5rem", 
              fontWeight: "600",
              color: "var(--foreground)"
            }}>
              Select Task:
            </label>
            <select
              value={selectedTask?.id || ""}
              onChange={(e) => {
                const task = tasks.find(t => t.id === e.target.value);
                if (task) handleTaskSelect(task);
              }}
              style={{ 
                width: "100%", 
                padding: "0.75rem", 
                border: "1px solid var(--border)", 
                borderRadius: "0.5rem",
                background: "var(--background)",
                color: "var(--foreground)",
                fontSize: "0.875rem"
              }}
            >
              <option value="">Choose a task...</option>
              {tasks.map(task => (
                <option key={task.id} value={task.id}>
                  {task.name} ({task.status})
                </option>
              ))}
            </select>
          </div>

          {selectedTask && (
            <div style={{ 
              background: "var(--gray-50)", 
              padding: "1.5rem", 
              borderRadius: "0.75rem",
              border: "1px solid var(--border)"
            }}>
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "0.5rem", 
                marginBottom: "1rem" 
              }}>
                <div style={{ fontSize: "1.5rem" }}>🔧</div>
                <h4 style={{ 
                  margin: 0, 
                  fontSize: "1.25rem", 
                  fontWeight: "600",
                  color: "var(--foreground)"
                }}>
                  {selectedTask.name}
                </h4>
                <span style={{
                  padding: "0.25rem 0.5rem",
                  borderRadius: "0.375rem",
                  fontSize: "0.75rem",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  background: selectedTask.status === 'completed' ? 'var(--success-100)' : 
                            selectedTask.status === 'in-progress' ? 'var(--warning-100)' : 'var(--primary-100)',
                  color: selectedTask.status === 'completed' ? 'var(--success-800)' : 
                        selectedTask.status === 'in-progress' ? 'var(--warning-800)' : 'var(--primary-800)'
                }}>
                  {selectedTask.status}
                </span>
              </div>
              
              {taskLeaders.length === 0 ? (
                <div style={{ 
                  textAlign: "center", 
                  padding: "2rem", 
                  color: "var(--muted)" 
                }}>
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💡</div>
                  <p>No contributions yet</p>
                  <p style={{ fontSize: "0.875rem" }}>Be the first to contribute to this task!</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {taskLeaders.map((contribution, index) => {
                    const isTopThree = index < 3;
                    const rankColors = {
                      0: { bg: "var(--warning-100)", border: "var(--warning-300)", text: "var(--warning-800)", icon: "🥇" },
                      1: { bg: "var(--gray-100)", border: "var(--gray-300)", text: "var(--gray-800)", icon: "🥈" },
                      2: { bg: "var(--orange-100)", border: "var(--orange-300)", text: "var(--orange-800)", icon: "🥉" }
                    };
                    const rankStyle = isTopThree ? rankColors[index] : { 
                      bg: "var(--gray-50)", 
                      border: "var(--border)", 
                      text: "var(--foreground)",
                      icon: `#${index + 1}`
                    };
                    
                    return (
                      <div
                        key={index}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                          padding: isTopThree ? "1rem" : "0.75rem",
                          background: rankStyle.bg,
                          border: `2px solid ${rankStyle.border}`,
                          borderRadius: "0.75rem",
                          transition: "all 0.2s ease",
                          transform: isTopThree ? "scale(1.02)" : "scale(1)",
                          boxShadow: isTopThree ? "var(--shadow-md)" : "var(--shadow-sm)"
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = "scale(1.02)";
                          e.target.style.boxShadow = "var(--shadow-lg)";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = isTopThree ? "scale(1.02)" : "scale(1)";
                          e.target.style.boxShadow = isTopThree ? "var(--shadow-md)" : "var(--shadow-sm)";
                        }}
                      >
                        <div style={{
                          fontSize: isTopThree ? "1.5rem" : "1.25rem",
                          fontWeight: "700",
                          color: rankStyle.text,
                          minWidth: "2rem",
                          textAlign: "center"
                        }}>
                          {rankStyle.icon}
                        </div>
                        
                        <div style={{ flex: 1 }}>
                          <div style={{
                            fontSize: isTopThree ? "1.125rem" : "1rem",
                            fontWeight: "600",
                            color: rankStyle.text,
                            marginBottom: "0.25rem"
                          }}>
                            {contribution.players.username}
                          </div>
                          <div style={{
                            fontSize: "0.875rem",
                            color: "var(--muted)",
                            display: "flex",
                            gap: "1rem",
                            flexWrap: "wrap"
                          }}>
                            <span>💰 {contribution.amount} coins</span>
                            <span>📅 {new Date(contribution.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        
                        {isTopThree && (
                          <div style={{
                            fontSize: "0.75rem",
                            fontWeight: "600",
                            color: rankStyle.text,
                            background: rankStyle.border,
                            padding: "0.25rem 0.5rem",
                            borderRadius: "0.375rem",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em"
                          }}>
                            {index === 0 ? "Top Contributor" : index === 1 ? "Second" : "Third"}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
