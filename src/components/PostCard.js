// src/components/PostCard.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { doc, updateDoc, arrayUnion, arrayRemove, increment } from "firebase/firestore";
import { db } from "../firebase";
import toast from "react-hot-toast";
import { format } from "timeago.js";
import {
  FiHeart, FiMessageCircle, FiShare2, FiCopy, FiCheck,
  FiMoreHorizontal, FiWhatsapp
} from "react-icons/fi";
import { FaWhatsapp, FaTelegram, FaTwitter } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function PostCard({ post, user }) {
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const liked = post.likes?.includes(user?.uid);
  const postUrl = `${window.location.origin}/post/${post.id}`;
  const shareText = `Duba wannan post akan ShareHub: ${post.text?.substring(0, 60)}...`;

  const handleLike = async () => {
    if (!user) return;
    const ref = doc(db, "posts", post.id);
    if (liked) {
      await updateDoc(ref, { likes: arrayRemove(user.uid) });
    } else {
      await updateDoc(ref, { likes: arrayUnion(user.uid) });
      toast("❤️ Ka so post", { duration: 1000 });
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(postUrl);
      setCopied(true);
      toast.success("Link ya kwafa! Aika zuwa abokinka 🔗");
      setTimeout(() => setCopied(false), 2000);
      // Increment share count
      await updateDoc(doc(db, "posts", post.id), { shareCount: increment(1) });
    } catch {
      toast.error("Kasa kwafa link");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "ShareHub Post",
          text: shareText,
          url: postUrl,
        });
        await updateDoc(doc(db, "posts", post.id), { shareCount: increment(1) });
        toast.success("An raba post ✓");
      } catch (e) {
        if (e.name !== "AbortError") toast.error("Kasa share");
      }
    } else {
      setShowShare(true);
    }
  };

  const shareLinks = [
    {
      name: "WhatsApp",
      icon: <FaWhatsapp size={20} />,
      color: "#25D366",
      url: `https://wa.me/?text=${encodeURIComponent(shareText + "\n" + postUrl)}`,
    },
    {
      name: "Telegram",
      icon: <FaTelegram size={20} />,
      color: "#0088cc",
      url: `https://t.me/share/url?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(shareText)}`,
    },
    {
      name: "Twitter/X",
      icon: <FaTwitter size={20} />,
      color: "#1DA1F2",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(postUrl)}`,
    },
  ];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
      style={{ marginBottom: "16px", overflow: "hidden" }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
        <Link to={`/profile/${post.authorId}`} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src={post.authorPhoto || `https://ui-avatars.com/api/?name=${post.authorName}&background=ff6b35&color=fff`}
            alt="avatar" className="avatar"
            style={{ width: "40px", height: "40px" }}
          />
          <div>
            <p style={{ fontWeight: 700, fontSize: "15px", color: "#f0f0ff" }}>{post.authorName}</p>
            <p style={{ fontSize: "12px", color: "#555577" }}>
              {post.createdAt?.toDate ? format(post.createdAt.toDate()) : "Yanzu"}
            </p>
          </div>
        </Link>
        <button className="btn-ghost" style={{ padding: "6px", borderRadius: "50%", border: "none" }}>
          <FiMoreHorizontal size={18} />
        </button>
      </div>

      {/* Text */}
      {post.text && (
        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#d0d0f0", marginBottom: "14px" }}>
          {post.text}
        </p>
      )}

      {/* Image */}
      {post.imageUrl && (
        <img
          src={post.imageUrl} alt="post"
          style={{ width: "100%", maxHeight: "320px", objectFit: "cover", borderRadius: "10px", marginBottom: "14px" }}
        />
      )}

      {/* Stats */}
      <div style={{ display: "flex", gap: "16px", marginBottom: "12px" }}>
        <span style={{ fontSize: "12px", color: "#555577" }}>
          {post.likes?.length || 0} likes · {post.shareCount || 0} shares
        </span>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "8px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        {/* Like */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          style={{
            flex: 1, padding: "9px",
            background: liked ? "rgba(255,71,87,0.12)" : "transparent",
            border: liked ? "1px solid rgba(255,71,87,0.3)" : "1px solid rgba(255,255,255,0.06)",
            borderRadius: "10px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
            color: liked ? "#ff4757" : "#8888aa",
            fontSize: "13px", fontWeight: 600,
            fontFamily: "'Outfit', sans-serif",
            transition: "all 0.2s"
          }}
        >
          <FiHeart size={16} fill={liked ? "#ff4757" : "none"} />
          So
        </motion.button>

        {/* Comment */}
        <Link
          to={`/post/${post.id}`}
          style={{
            flex: 1, padding: "9px",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "10px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
            color: "#8888aa", fontSize: "13px", fontWeight: 600,
            fontFamily: "'Outfit', sans-serif",
            textDecoration: "none"
          }}
        >
          <FiMessageCircle size={16} />
          Magana
        </Link>

        {/* Share */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleNativeShare}
          style={{
            flex: 1, padding: "9px",
            background: "rgba(255,107,53,0.1)",
            border: "1px solid rgba(255,107,53,0.25)",
            borderRadius: "10px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
            color: "#ff6b35", fontSize: "13px", fontWeight: 700,
            fontFamily: "'Outfit', sans-serif",
            transition: "all 0.2s"
          }}
        >
          <FiShare2 size={16} />
          Raba
        </motion.button>
      </div>

      {/* Share Panel */}
      <AnimatePresence>
        {showShare && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              marginTop: "12px", padding: "16px",
              background: "rgba(255,107,53,0.06)",
              border: "1px solid rgba(255,107,53,0.15)",
              borderRadius: "12px", overflow: "hidden"
            }}
          >
            <p style={{ color: "#ff6b35", fontSize: "13px", fontWeight: 700, marginBottom: "12px" }}>
              📤 Aika Link Zuwa:
            </p>

            {/* Copy Link */}
            <div style={{
              display: "flex", alignItems: "center", gap: "8px",
              background: "#12121f", borderRadius: "8px",
              padding: "8px 12px", marginBottom: "12px",
              border: "1px solid rgba(255,255,255,0.06)"
            }}>
              <input
                readOnly value={postUrl}
                style={{
                  flex: 1, background: "none", border: "none",
                  color: "#8888aa", fontSize: "12px",
                  fontFamily: "'Space Mono', monospace", padding: 0
                }}
              />
              <button
                onClick={handleCopyLink}
                style={{
                  background: "#ff6b35", border: "none",
                  borderRadius: "6px", padding: "6px 10px",
                  cursor: "pointer", color: "white",
                  display: "flex", alignItems: "center", gap: "4px",
                  fontSize: "12px", fontWeight: 700,
                  fontFamily: "'Outfit', sans-serif"
                }}
              >
                {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
                {copied ? "An Kwafa" : "Kwafa"}
              </button>
            </div>

            {/* Social Platforms */}
            <div style={{ display: "flex", gap: "8px" }}>
              {shareLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={async () => {
                    await updateDoc(doc(db, "posts", post.id), { shareCount: increment(1) });
                  }}
                  style={{
                    flex: 1, padding: "10px 6px",
                    background: `${s.color}18`,
                    border: `1px solid ${s.color}40`,
                    borderRadius: "10px",
                    display: "flex", flexDirection: "column",
                    alignItems: "center", gap: "4px",
                    color: s.color, textDecoration: "none",
                    fontSize: "10px", fontWeight: 700,
                    fontFamily: "'Outfit', sans-serif",
                    transition: "all 0.2s"
                  }}
                >
                  {s.icon}
                  {s.name}
                </a>
              ))}
            </div>

            <button
              onClick={() => setShowShare(false)}
              style={{
                width: "100%", marginTop: "10px",
                background: "none", border: "none",
                color: "#555577", fontSize: "12px",
                cursor: "pointer", padding: "4px"
              }}
            >
              Rufe
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
