import Link from "next/link";

export default function GamesMenu() {
  return (
    <div style={{ 
      padding: "2rem", 
      maxWidth: "1000px", 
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
          fontSize: "2.5rem", 
          fontWeight: "700", 
          color: "var(--foreground)",
          marginBottom: "0.5rem",
          background: "linear-gradient(135deg, var(--primary-600), var(--primary-800))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          🎮 Game Center
        </h1>
        <p className="text-muted" style={{ fontSize: "1.125rem", marginBottom: "2rem" }}>
          Play games to earn coins and contribute to community repairs!
        </p>
      </div>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
        gap: "2rem" 
      }}>
        <Link href="/games/clicker" style={{ textDecoration: "none" }} className="fade-in">
          <div className="card" style={{
            textAlign: "center",
            border: "2px solid var(--primary-200)",
            background: "linear-gradient(135deg, var(--primary-50), var(--primary-100))",
            cursor: "pointer"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎯</div>
            <h3 style={{ 
              color: "var(--primary-700)", 
              margin: "0 0 1rem 0",
              fontSize: "1.5rem"
            }}>
              Clicker Game
            </h3>
            <p className="text-muted" style={{ marginBottom: "1.5rem" }}>
              Click 20 times to win coins
            </p>
            <div style={{ 
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              color: "var(--success-600)",
              fontWeight: "600",
              fontSize: "1.125rem"
            }}>
              <span>💰</span>
              <span>+10 coins</span>
            </div>
          </div>
        </Link>
        
        <Link href="/games/memory" style={{ textDecoration: "none" }} className="fade-in">
          <div className="card" style={{
            textAlign: "center",
            border: "2px solid var(--success-200)",
            background: "linear-gradient(135deg, var(--success-50), var(--success-100))",
            cursor: "pointer"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🧠</div>
            <h3 style={{ 
              color: "var(--success-700)", 
              margin: "0 0 1rem 0",
              fontSize: "1.5rem"
            }}>
              Memory Game
            </h3>
            <p className="text-muted" style={{ marginBottom: "1.5rem" }}>
              Match 3 pairs to win coins
            </p>
            <div style={{ 
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              color: "var(--success-600)",
              fontWeight: "600",
              fontSize: "1.125rem"
            }}>
              <span>💰</span>
              <span>+10 coins</span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
