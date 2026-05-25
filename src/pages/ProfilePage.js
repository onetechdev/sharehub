// src/pages/ProfilePage.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import PostCard from "../components/PostCard";
import { FiGrid } from "react-icons/fi";
import { motion } from "framer-motion";

export default function ProfilePage({ user }) {
  const { uid } = useParams();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getDoc(doc(db, "users", uid)).then((snap) => {
      if (snap.exists()) setProfile(snap.data());
    });

    const q = query(
      collection(db, "posts"),
      where("authorId", "==", uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [uid]);

  if (!profile) return null;

  return (
    <div className="page-container">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
        style={{ marginBottom: "24px", textAlign: "center", padding: "36px 20px" }}
      >
        <div style={{ position: "relative", display: "inline-block", marginBottom: "16px" }}>
          <img
            src={profile.photoURL || `https://ui-avatars.com/api/?name=${profile.displayName}&background=ff6b35&color=fff&size=120`}
            alt="avatar" className="avatar"
            style={{ width: "90px", height: "90px" }}
          />
          <div style={{
            position: "absolute", bottom: "2px", right: "2px",
            width: "18px", height: "18px", borderRadius: "50%",
            background: "#00d4a1", border: "2px solid #12121f"
          }} />
        </div>
        <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#f0f0ff", marginBottom: "4px" }}>
          {profile.displayName}
        </h2>
        <p style={{ color: "#8888aa", fontSize: "14px", marginBottom: "20px" }}>
          {profile.bio || "ShareHub member"}
        </p>

        {/* Stats */}
        <div style={{ display: "flex", justifyContent: "center", gap: "40px" }}>
          {[
            { label: "Posts", value: posts.length },
            { label: "Followers", value: profile.followers?.length || 0 },
            { label: "Following", value: profile.following?.length || 0 },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <p style={{ fontSize: "22px", fontWeight: 800, color: "#ff6b35" }}>{s.value}</p>
              <p style={{ fontSize: "12px", color: "#8888aa", fontWeight: 500 }}>{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Posts */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
        <FiGrid size={16} color="#ff6b35" />
        <h3 style={{ fontWeight: 700, fontSize: "16px", color: "#f0f0ff" }}>Posts</h3>
      </div>

      {posts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#555577" }}>
          Babu posts tukuna
        </div>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} user={user} />)
      )}
    </div>
  );
}
