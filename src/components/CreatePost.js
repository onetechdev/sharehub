// src/components/CreatePost.js
import React, { useState, useRef } from "react";
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase";
import { v4 as uuidv4 } from "uuid";
import toast from "react-hot-toast";
import { FiImage, FiSend, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function CreatePost({ user }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Hoto yana da girma. Max 5MB");
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!text.trim() && !image) {
      toast.error("Rubuta wani abu ko zaɓi hoto");
      return;
    }
    setLoading(true);
    try {
      let imageUrl = null;
      if (image) {
        const imgRef = ref(storage, `posts/${uuidv4()}_${image.name}`);
        const snap = await uploadBytes(imgRef, image);
        imageUrl = await getDownloadURL(snap.ref);
      }

      const postRef = await addDoc(collection(db, "posts"), {
        text: text.trim(),
        imageUrl,
        authorId: user.uid,
        authorName: user.displayName,
        authorPhoto: user.photoURL,
        likes: [],
        comments: [],
        shareCount: 0,
        createdAt: serverTimestamp(),
      });

      // Update post count
      await updateDoc(doc(db, "users", user.uid), {
        postCount: increment(1)
      });

      setText("");
      setImage(null);
      setPreview(null);
      toast.success("An raba post ✓");
    } catch (err) {
      toast.error("Kasa. Sake gwadawa.");
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="card" style={{ marginBottom: "20px" }}>
      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
        <img
          src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}&background=ff6b35&color=fff`}
          alt="avatar" className="avatar"
          style={{ width: "42px", height: "42px", flexShrink: 0 }}
        />
        <div style={{ flex: 1 }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Menene kake tunani? Share tare da duniya..."
            rows={3}
            maxLength={500}
            style={{ fontSize: "15px", marginBottom: "8px" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#555577", fontSize: "12px" }}>{text.length}/500</span>
          </div>

          {/* Image Preview */}
          <AnimatePresence>
            {preview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{ position: "relative", marginTop: "10px" }}
              >
                <img
                  src={preview} alt="preview"
                  style={{ width: "100%", maxHeight: "240px", objectFit: "cover", borderRadius: "10px" }}
                />
                <button
                  onClick={() => { setImage(null); setPreview(null); }}
                  style={{
                    position: "absolute", top: "8px", right: "8px",
                    background: "rgba(0,0,0,0.7)", border: "none",
                    borderRadius: "50%", width: "28px", height: "28px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer", color: "white"
                  }}
                >
                  <FiX size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
            <button
              className="btn-ghost"
              onClick={() => fileRef.current.click()}
              style={{ padding: "8px 14px" }}
            >
              <FiImage size={16} /> Hoto
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} hidden />
            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={loading || (!text.trim() && !image)}
              style={{ opacity: loading || (!text.trim() && !image) ? 0.5 : 1 }}
            >
              {loading ? "Ana aika..." : <><FiSend size={15} /> Share</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
