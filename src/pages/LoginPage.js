// src/pages/LoginPage.js
import React, { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, db } from "../firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { RiShareForwardLine } from "react-icons/ri";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const u = result.user;

      // Save user to Firestore if new
      const userRef = doc(db, "users", u.uid);
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        await setDoc(userRef, {
          uid: u.uid,
          displayName: u.displayName,
          photoURL: u.photoURL,
          email: u.email,
          bio: "",
          followers: [],
          following: [],
          postCount: 0,
          createdAt: serverTimestamp(),
        });
      }
      toast.success(`Barka da zuwa, ${u.displayName}! 🎉`);
    } catch (err) {
      toast.error("Login ya kasa. Sake gwadawa.");
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex",
      alignItems: "center", justifyContent: "center",
      padding: "20px", position: "relative", overflow: "hidden"
    }}>
      {/* Background blobs */}
      <div style={{
        position: "absolute", width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 70%)",
        top: "-100px", left: "-100px", borderRadius: "50%"
      }} />
      <div style={{
        position: "absolute", width: "300px", height: "300px",
        background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)",
        bottom: "-50px", right: "-50px", borderRadius: "50%"
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          background: "rgba(26,26,46,0.95)",
          border: "1px solid rgba(255,107,53,0.2)",
          borderRadius: "24px",
          padding: "48px 40px",
          width: "100%", maxWidth: "420px",
          textAlign: "center",
          backdropFilter: "blur(20px)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(255,107,53,0.08)"
        }}
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          style={{
            width: "72px", height: "72px", borderRadius: "20px",
            background: "linear-gradient(135deg, #ff6b35, #ff9a35)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px",
            boxShadow: "0 8px 24px rgba(255,107,53,0.4)"
          }}
        >
          <RiShareForwardLine size={36} color="white" />
        </motion.div>

        <h1 style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "28px", fontWeight: 700,
          color: "#f0f0ff", letterSpacing: "2px",
          marginBottom: "8px"
        }}>
          SHARE<span style={{ color: "#ff6b35" }}>HUB</span>
        </h1>

        <p style={{
          color: "#8888aa", fontSize: "15px",
          lineHeight: 1.5, marginBottom: "40px"
        }}>
          Raba abubuwa masu kyau da abokanka.<br />
          <span style={{ color: "#ff6b35", fontWeight: 600 }}>Share. Connect. Inspire.</span>
        </p>

        {/* Features */}
        {["📸 Share posts & media", "🔗 Send links to friends", "❤️ Like & comment live"].map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            style={{
              background: "rgba(255,107,53,0.06)",
              border: "1px solid rgba(255,107,53,0.12)",
              borderRadius: "10px",
              padding: "10px 16px",
              marginBottom: "10px",
              color: "#c0c0d8",
              fontSize: "14px",
              textAlign: "left",
              fontWeight: 500
            }}
          >
            {f}
          </motion.div>
        ))}

        <div style={{ height: "32px" }} />

        {/* Google Login Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGoogle}
          disabled={loading}
          style={{
            width: "100%", padding: "14px 20px",
            background: loading ? "#1a1a2e" : "white",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "12px",
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: "12px", cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600, fontSize: "16px",
            color: "#1a1a2e",
            transition: "all 0.2s",
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
          }}
        >
          {loading ? (
            <>
              <div style={{
                width: "20px", height: "20px",
                border: "2px solid #ff6b35",
                borderTop: "2px solid transparent",
                borderRadius: "50%",
                animation: "spin 0.7s linear infinite"
              }} />
              <span style={{ color: "#8888aa" }}>Ana shiga...</span>
            </>
          ) : (
            <>
              <FcGoogle size={22} />
              <span>Shiga da Google</span>
            </>
          )}
        </motion.button>

        <p style={{ color: "#444466", fontSize: "12px", marginTop: "20px" }}>
          Ta hanyar shiga, ka amince da sharuɗɗanmu.
        </p>
      </motion.div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
