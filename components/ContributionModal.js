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
    <div className="contribution-modal">
      <div className="contribution-content">
        <div style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ 
            margin: "0 0 0.5rem 0", 
            color: "var(--foreground)",
            fontSize: "1.5rem",
            fontWeight: "600"
          }}>
            💰 Contribute to Task
          </h3>
          <p style={{ 
            margin: 0, 
            color: "var(--muted)",
            fontSize: "1rem"
          }}>
            {task?.name}
          </p>
        </div>

        {task && (
          <div style={{ 
            marginBottom: "1.5rem",
            padding: "1rem",
            background: "var(--gray-50)",
            borderRadius: "0.75rem",
            border: "1px solid var(--border)"
          }}>
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              marginBottom: "0.5rem",
              fontSize: "0.875rem",
              color: "var(--muted)"
            }}>
              <span>Progress</span>
              <span>{task.current_points} / {task.required_points} coins</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ 
                  width: `${Math.round((task.current_points / task.required_points) * 100)}%`
                }}
              />
            </div>
            <div style={{ 
              textAlign: "center", 
              marginTop: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "var(--foreground)"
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
              color: "var(--foreground)"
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
                border: "1px solid var(--border)",
                borderRadius: "0.75rem",
                fontSize: "1rem",
                background: "var(--background)",
                color: "var(--foreground)"
              }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <p style={{ 
              margin: "0 0 0.75rem 0", 
              fontSize: "0.875rem", 
              color: "var(--muted)" 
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
                    border: "1px solid var(--border)",
                    borderRadius: "0.5rem",
                    background: "var(--background)",
                    color: "var(--foreground)",
                    cursor: "pointer",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    transition: "all 0.2s ease"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = "var(--primary-50)";
                    e.target.style.borderColor = "var(--primary-300)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = "var(--background)";
                    e.target.style.borderColor = "var(--border)";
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
              className="btn btn-secondary"
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !amount || amount <= 0}
              className="btn btn-primary"
              style={{ flex: 1 }}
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
