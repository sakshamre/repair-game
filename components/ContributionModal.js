"use client";
import { useState } from "react";

export default function ContributionModal({ isOpen, onClose, task, onContribute }) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;
    
    setLoading(true);
    try {
      await onContribute(task.id, parseInt(amount));
      setAmount("");
      onClose();
    } catch (error) {
      console.error("Contribution error:", error);
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [10, 25, 50, 100];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" style={{ backdropFilter: "blur(4px)" }}>
      <div className="cyber-card p-8 rounded-xl border border-cyber-primary/30 max-w-md w-full mx-4" style={{ 
        background: "rgba(15, 15, 26, 0.95)",
        boxShadow: "0 0 30px rgba(0, 255, 255, 0.4)"
      }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ 
            margin: "0 0 0.5rem 0", 
            color: "#00FFFF",
            fontSize: "1.5rem",
            fontWeight: "600",
            textShadow: "0 0 10px rgba(0, 255, 255, 0.5)"
          }}>
            💰 Contribute to Task
          </h3>
          <p style={{ 
            margin: 0, 
            color: "#9CA3AF",
            fontSize: "1rem"
          }}>
            {task?.name}
          </p>
        </div>

        {task && (
          <div style={{ 
            marginBottom: "1.5rem",
            padding: "1rem",
            background: "#374151",
            borderRadius: "0.75rem",
            border: "1px solid #00FFFF"
          }}>
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              marginBottom: "0.5rem",
              fontSize: "0.875rem",
              color: "#9CA3AF"
            }}>
              <span>Progress</span>
              <span>{task.current_points} / {task.required_points} coins</span>
            </div>
            <div style={{ 
              width: "100%", 
              height: "8px", 
              background: "#1f2937", 
              borderRadius: "4px", 
              overflow: "hidden",
              border: "1px solid #00FFFF"
            }}>
              <div 
                style={{ 
                  width: `${Math.round((task.current_points / task.required_points) * 100)}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #00FFFF, #00CCCC)",
                  borderRadius: "4px",
                  boxShadow: "0 0 10px rgba(0, 255, 255, 0.5)"
                }}
              />
            </div>
            <div style={{ 
              textAlign: "center", 
              marginTop: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#00FFFF",
              textShadow: "0 0 5px rgba(0, 255, 255, 0.5)"
            }}>
              {Math.round((task.current_points / task.required_points) * 100)}% Complete
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "600",
              color: "#E5E7EB"
            }}>
              Contribution Amount (Coins)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              min="1"
              required
              style={{
                width: "100%",
                padding: "0.875rem 1rem",
                border: "1px solid #374151",
                borderRadius: "0.75rem",
                fontSize: "1rem",
                background: "#0f0f1a",
                color: "#E5E7EB",
                focus: "border-cyber-primary"
              }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <p style={{ 
              margin: "0 0 0.75rem 0", 
              fontSize: "0.875rem", 
              color: "#9CA3AF" 
            }}>
              Quick amounts:
            </p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {quickAmounts.map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => setAmount(quickAmount.toString())}
                  style={{
                    padding: "0.5rem 1rem",
                    border: "1px solid #374151",
                    borderRadius: "0.5rem",
                    background: "#0f0f1a",
                    color: "#E5E7EB",
                    cursor: "pointer",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    transition: "all 0.2s ease"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = "rgba(0, 255, 255, 0.1)";
                    e.target.style.borderColor = "#00FFFF";
                    e.target.style.color = "#00FFFF";
                    e.target.style.boxShadow = "0 0 10px rgba(0, 255, 255, 0.3)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = "#0f0f1a";
                    e.target.style.borderColor = "#374151";
                    e.target.style.color = "#E5E7EB";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  {quickAmount} coins
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={onClose}
              style={{ 
                flex: 1,
                padding: "0.75rem 1rem",
                border: "1px solid #374151",
                borderRadius: "0.5rem",
                background: "transparent",
                color: "#9CA3AF",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontWeight: "500",
                transition: "all 0.2s ease"
              }}
              onMouseOver={(e) => {
                e.target.style.borderColor = "#FF00FF";
                e.target.style.color = "#FF00FF";
                e.target.style.boxShadow = "0 0 10px rgba(255, 0, 255, 0.3)";
              }}
              onMouseOut={(e) => {
                e.target.style.borderColor = "#374151";
                e.target.style.color = "#9CA3AF";
                e.target.style.boxShadow = "none";
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !amount || amount <= 0}
              style={{ 
                flex: 1,
                padding: "0.75rem 1rem",
                border: "none",
                borderRadius: "0.5rem",
                background: "linear-gradient(135deg, #00FFFF, #FF00FF)",
                color: "white",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontWeight: "500",
                transition: "all 0.2s ease",
                boxShadow: "0 0 15px rgba(0, 255, 255, 0.4)",
                textShadow: "0 0 5px rgba(255, 255, 255, 0.5)"
              }}
            >
              {loading ? (
                <>
                  <div className="loading-spinner" style={{ marginRight: "0.5rem" }} />
                  Contributing...
                </>
              ) : (
                `💎 Contribute ${amount || 0} Coins`
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
