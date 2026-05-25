// src/components/LoadingScreen.js
import React from "react";

export default function LoadingScreen() {
  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "#0a0a14",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: "20px", zIndex: 9999
    }}>
      <div style={{
        width: "56px", height: "56px",
        border: "3px solid rgba(255,107,53,0.2)",
        borderTop: "3px solid #ff6b35",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite"
      }} />
      <p style={{
        color: "#ff6b35",
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 600, fontSize: "16px",
        letterSpacing: "2px"
      }}>SHAREHUB</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
