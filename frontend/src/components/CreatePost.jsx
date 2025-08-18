import { useState, useRef } from "react";
import "./CreatePost.css"; 

export default function CreatePost({token, onPostCreated }) {
  const [newPostText, setNewPostText] = useState("");
  const [imgFile, setImgFile] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    setError("");
    if (!newPostText.trim()) {
      setError("Post cannot be empty.");
      return;
    }
    
    let img_url = imgFile ? imgFile.name : "";
    try {
      const response = await fetch("http://localhost:8000/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: newPostText, img_url }),
      });
      if (response.status === 201) {
        setNewPostText("");
        setImgFile(null);
        if (onPostCreated) {
          onPostCreated();
        }
      } else {
        const res = await response.json();
        setError(res.error || "Failed to create post.");
      }
    } catch (err) {
      setError("Failed to create post.");
    }
  };

  return (
    <>
      <form onSubmit={handleCreatePost} className="create-post-form">
        <input
          type="text"
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder="What's on your mind?"
        />
        <div className="upload-image-row">
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={(e) => setImgFile(e.target.files[0])}
          />
          <button
            type="button"
            onClick={handleUploadClick}
            className="upload-image-button"
          >
            Upload Image
          </button>
          <button type="submit" className="create-post-button">
            Create Post
          </button>
          {imgFile && <span className="selected-image">{imgFile.name}</span>}
          </div>
            {error && <div style={{ color: "red" }}>{error}</div>}
            </form>
          </>
        );
    }