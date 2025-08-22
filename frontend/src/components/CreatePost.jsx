import { useEffect, useState } from "react";
import profileIcon from "../assets/profileIcon.jpg";
import { useNavigate } from "react-router-dom";
import { createPost } from "../services/posts";
import { Edit3, Camera } from "lucide-react";
import { X } from "lucide-react"; // example icon for remove

const CreatePost = ({ setPosts }) => {
  const [postInput, setPostInput] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [inputValidation, setInputValidation] = useState(false);
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const userStr = localStorage.getItem("user");
  const user = JSON.parse(userStr);

  function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  async function handleImageSelect(event) {
    const file = event.target.files[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }
    // Validate file size (e.g., 5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      alert("Image must be less than 5MB");
      return;
    }

    try {
      // const base64String = await convertToBase64(file);
      setSelectedImage(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } catch (error) {
      console.error("Error converting image:", error);
      alert("Error processing image");
    }
  }

  // Remove selected image
  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    // Reset file input
    const fileInput = document.getElementById("imageInput");
    if (fileInput) fileInput.value = "";
  };

  async function handlePostSubmit(event) {
    event.preventDefault();
    setError(false);
    setIsUploading(true);

    if (postInput.length == 0) {
      setInputValidation(true);
      setIsUploading(false);
      return;
    }

    const token = localStorage.getItem("token");
    const loggedIn = token !== null;

    if (!loggedIn) {
      navigate("/login");
      return;
    }

    try {
      const data = await createPost(token, postInput, selectedImage);

      if (!data) {
        setIsUploading(false);
        setError(data);
        return;
      }

      // Clear form on successful post
      setPostInput("");
      setSelectedImage(null);
      setImagePreview(null);

      // Reset file input
      const fileInput = document.getElementById("imageInput");
      if (fileInput) fileInput.value = "";

      setPosts((prev) => [data.post, ...prev]);
      localStorage.setItem("token", data.token);
    } catch (error) {
      console.error("Error creating post:", error);
      setError("Failed to create post — please try again.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div
      className="has flex box"
      style={{
        maxWidth: "60rem",
        width: "100%",
        margin: "auto",
        marginTop: "15rem",
        marginBottom: "10rem",
        padding: "2rem",
        backgroundColor: "#fcfcfcff",
        borderRadius: "0px 0px 0px 0px",
        border: "1px solid #c0c0c0",
        borderTop: "0px",
        borderRight: "0px",
        borderLeft: "0px",
        boxShadow: "0 2px 0px rgba(102, 0, 255, 0.25)",
        color: "#333333",
      }}
    >
      {inputValidation && (
        <h1
          style={{
            color: "#7c3aed",
            fontSize: "1rem",
            textAlign: "left",
            marginLeft: "6.5rem",
          }}
        >
          Ooops I think you forgot to type out whats on your mind!
        </h1>
      )}
      {error && (
        <h1
          style={{
            color: "#f00000ff",
            fontSize: "1rem",
            textAlign: "left",
            marginLeft: "6.5rem",
          }}
        >
          {error}
        </h1>
      )}
      <div className="is-flex is-align-items-center mb-6">
        <img
          src={user.profile_pic}
          alt=""
          style={{
            width: "5rem",
            height: "5rem",
            marginRight: "1rem",
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid #8b45c1",
          }}
        />

        <input
          type="text"
          placeholder={`Whats on your mind ${capitalize(user.first_name)}?`}
          className="p-4 is-small"
          style={{
            borderRadius: "1rem",
            fontSize: "1rem",
            height: "4rem",
            border: "2px solid  rgba(102, 0, 255, 0.25)", // Light default border
            outline: "none",
          }}
          value={postInput}
          onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
          onBlur={(e) =>
            (e.target.style.borderColor = "rgba(102, 0, 255, 0.25)")
          }
          onChange={(e) => {
            setPostInput(e.target.value);
            setInputValidation(false);
          }}
        />
      </div>
      {imagePreview && !isUploading && (
        <div className="mb-4 relative">
          <img
            src={imagePreview}
            alt="Preview"
            className="image"
            style={{
              width: "300px",
              height: "200px",
              objectFit: "cover",
            }}
          />
        </div>
      )}
      <div className="is-flex is-justify-content-space-evenly">
        {isUploading ? (
          <button className="button is-link is-loading">Loading</button>
        ) : (
          <>
            {!imagePreview ? (
              // Show upload button when no image
              <>
                <label
                  htmlFor="imageInput"
                  className="flex items-center gap-2 px-3 py-2 bg-purple-100 text-purple-700 rounded-lg cursor-pointer hover:bg-purple-200 transition-colors"
                >
                  <span
                    className="custom-button"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    Upload Photo <Camera size={30} color="purple" />
                  </span>
                </label>
                <input
                  id="imageInput"
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="is-hidden"
                  data-testid="image-input"
                />
              </>
            ) : (
              // Show remove button when image exists
              <button
                onClick={removeImage}
                className="flex items-center gap-2 px-3 py-2 bg-red-100 text-red-700 rounded-lg cursor-pointer hover:bg-red-200 transition-colors"
              >
                <span
                  className="custom-button"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  Remove Photo <X size={30} color="purple" />
                </span>
              </button>
            )}
            {/* Always show the "Share" button when not uploading */}
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
              className="custom-button"
              onClick={handlePostSubmit}
            >
              Share <Edit3 size={30} color="purple" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CreatePost;
