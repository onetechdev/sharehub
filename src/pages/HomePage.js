// src/pages/HomePage.js
import React, { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, limit } from "firebase/firestore";
import { db } from "../firebase";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import { motion } from "framer-motion";
import { RiFireLine } from "react-icons/ri";

export default function HomePage({ user }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"), limit(30));
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setPosts(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <div className="page-container">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: "24px" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
          <RiFireLine size={22} color="#ff6b35" />
          <h2 style={{ fontFamily: "'Space Mono', monospace", fontSize: "18px", color: "#f0f0ff", fontWeight: 700 }}>
            Abubuwan Yau
          </h2>
        </div>
        <p style={{ color: "#555577", fontSize: "13px" }}>
          Duba abin da abokanka suke raba
        </p>
      </motion.div>

      {/* Create Post */}
      <CreatePost user={user} />

      {/* Feed */}
      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[1, 2, 3].map((i) => (
            <div key={i} className="card" style={{ height: "160px", opacity: 0.4, animation: "pulse 1.5s ease infinite" }}>
              <div style={{ height: "14px", background: "#22223a", borderRadius: "7px", width: "60%", marginBottom: "12px" }} />
              <div style={{ height: "12px", background: "#22223a", borderRadius: "7px", width: "90%", marginBottom: "8px" }} />
              <div style={{ height: "12px", background: "#22223a", borderRadius: "7px", width: "75%" }} />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <p style={{ fontSize: "48px", marginBottom: "16px" }}>🌟</p>
          <p style={{ color: "#8888aa", fontSize: "16px", fontWeight: 600 }}>Babu posts tukuna</p>
          <p style={{ color: "#555577", fontSize: "14px" }}>Ka fara raba abubuwa masu kyau!</p>
        </div>
      ) : (
        posts.map((post, i) => (
          <PostCard key={post.id} post={post} user={user} />
        ))
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}
