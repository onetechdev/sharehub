// src/components/Navbar.js
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import toast from "react-hot-toast";
import { FiHome, FiUser, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { RiShareForwardLine } from "react-icons/ri";

export default function Navbar({ user }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    toast.success("An fita daga account ✓");
    navigate("/login");
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0,
        background: "rgba(10,10,20,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,107,53,0.15)",
        zIndex: 1000, padding: "0 16px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        height: "60px"
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "#ff6b35", display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <RiShareForwardLine size={18} color="white" />
          </div>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontWeight: 700, fontSize: "16px",
            color: "#f0f0ff", letterSpacing: "1px"
          }}>
            SHARE<span style={{ color: "#ff6b35" }}>HUB</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Link to="/" className="btn-ghost" style={{ padding: "6px 12px" }}>
            <FiHome size={16} /> <span style={{ fontSize: "13px" }}>Home</span>
          </Link>
          <Link to={`/profile/${user.uid}`} style={{ textDecoration: "none" }}>
            <img
              src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}&background=ff6b35&color=fff`}
              alt="avatar"
              className="avatar"
              style={{ width: "36px", height: "36px", cursor: "pointer" }}
            />
          </Link>
          <button onClick={handleLogout} className="btn-ghost" style={{ padding: "6px 12px" }}>
            <FiLogOut size={15} />
          </button>
        </div>
      </nav>
    </>
  );
}
