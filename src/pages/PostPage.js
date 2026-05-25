// src/pages/PostPage.js
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, onSnapshot, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../firebase";
import { format } from "timeago.js";
import PostCard from "../components/PostCard";
import toast from "react-hot-toast";
import { FiSend, FiArrowLeft } from "react-icons/fi";
import { motion } from "framer-motion";

export default function PostPage({ user }) {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "posts", postId), (snap) => {
      if (snap.exists()) setPost({ id: snap.id, ...snap.data() });
    });
    return () => unsub();
  }, [postId]);

  const sendComment = async () => {
    if (!comment.trim() || !user) return;
    setSending(true);
    try {
      await updateDoc(doc(db, "posts", postId), {
        comments: arrayUnion({
          uid: user.uid,
          name: user.displayName,
          photo: user.photoURL,
          text: comment.trim(),
          createdAt: new Date().toISOString(),
        }),
      });
      setComment("");
      toast.success("An aika comment ✓");
    } catch (err) {
      toast.error("Kasa aika");
    }
    setSending(false);
  };

  if (!post) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
      <div style={{ width: "40px", height: "40px", border: "3px solid #ff6b35", borderTop: "3px solid transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div className="page-container">
      <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#8888aa", textDecoration: "none", marginBottom: "20px", fontSize: "14px" }}>
        <FiArrowLeft size={16} /> Koma Baya
      </Link>

      <PostCard post={post} user={user} />

      {/* Comments Section */}
      <div className="card" style={{ marginTop: "16px" }}>
        <h3 style={{ fontWeight: 700, marginBottom: "16px", fontSize: "16px", color: "#f0f0ff" }}>
          💬 Maganar Mutane ({post.comments?.length || 0})
        </h3>

        {user && (
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
            <img src={user.photoURL} alt="me" className="avatar" style={{ width: "36px", height: "36px", flexShrink: 0 }} />
            <div style={{ flex: 1, display: "flex", gap: "8px" }}>
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendComment()}
                placeholder="Rubuta comment..."
                style={{ flex: 1 }}
              />
              <button
                className="btn-primary"
                onClick={sendComment}
                disabled={sending || !comment.trim()}
                style={{ padding: "0 16px", opacity: sending ? 0.6 : 1 }}
              >
                <FiSend size={15} />
              </button>
            </div>
          </div>
        )}

        {post.comments?.length === 0 && (
          <p style={{ color: "#555577", fontSize: "14px", textAlign: "center", padding: "20px" }}>
            Babu comment tukuna. Ka fara!
          </p>
        )}

        {[...(post.comments || [])].reverse().map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: "flex", gap: "10px",
              padding: "12px 0",
              borderBottom: "1px solid rgba(255,255,255,0.04)"
            }}
          >
            <img
              src={c.photo || `https://ui-avatars.com/api/?name=${c.name}&background=ff6b35&color=fff`}
              alt="avatar" className="avatar"
              style={{ width: "34px", height: "34px", flexShrink: 0 }}
            />
            <div>
              <p style={{ fontWeight: 700, fontSize: "13px", color: "#ff6b35" }}>{c.name}</p>
              <p style={{ fontSize: "14px", color: "#c0c0d8", lineHeight: 1.5 }}>{c.text}</p>
              <p style={{ fontSize: "11px", color: "#444466", marginTop: "4px" }}>
                {format(c.createdAt)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
