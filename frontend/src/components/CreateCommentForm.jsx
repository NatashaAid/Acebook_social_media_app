import { useState } from "react";
import { createComment } from "../services/posts";

function CreateCommentForm({ postId, onCommentSubmitted }) {
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!comment.trim()) {
      setError("Please enter a comment");
      return;
    }

    setIsLoading(true);
    const token = localStorage.getItem("token");

    try {
      const data = await createComment(postId, comment, token);
      onCommentSubmitted(data.comment);
      setComment("");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to post comment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      style={{
        marginTop: "1rem",
        marginBottom: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "600px",
        marginLeft: "auto",
        marginRight: "auto",
        padding: "0 1rem",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "0.5rem",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write a comment..."
          style={{
            flex: 1,
            padding: "0.5rem 1rem",
            borderRadius: "20px",
            border: "1px solid #c0c0c0",
            outline: "none",
            fontSize: "0.95rem",
            transition: "border 0.2s",
            minWidth: "0", // prevents input from overflowing in flex
          }}
          onFocus={(e) => (e.target.style.border = "1px solid #7B3FBF")}
          onBlur={(e) => (e.target.style.border = "1px solid #c0c0c0")}
        />
        <button
          type="submit"
          disabled={isLoading}
          style={{
            padding: "0.5rem 1.2rem",
            borderRadius: "20px",
            border: "none",
            backgroundColor: "#7B3FBF",
            color: "#fff",
            cursor: isLoading ? "not-allowed" : "pointer",
            fontWeight: "600",
            transition: "background-color 0.2s",
            whiteSpace: "nowrap",
          }}
          onMouseOver={(e) =>
            !isLoading && (e.currentTarget.style.backgroundColor = "#9c5fd1")
          }
          onMouseOut={(e) =>
            !isLoading && (e.currentTarget.style.backgroundColor = "#7B3FBF")
          }
        >
          {isLoading ? "Submitting..." : "Submit"}
        </button>
      </form>
      {error && (
        <p
          style={{
            color: "red",
            fontSize: "0.85rem",
            marginTop: "0.25rem",
            textAlign: "center",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default CreateCommentForm;
