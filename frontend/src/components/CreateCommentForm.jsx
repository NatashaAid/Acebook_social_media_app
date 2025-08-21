import { useState } from "react";
import { createComment } from "../services/posts";

function CreateCommentForm({ postId, onCommentSubmitted }) {
  // export function CreateCommentForm() {
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!comment) {
      setError("Please enter a comment");
      // setErrorColor("#ff4d4d");
      return;
    }

    setIsLoading(true);

    const token = localStorage.getItem("token");

    try {
      const newComment = await createComment(postId, comment, token);

      onCommentSubmitted(newComment.comment);

      setComment("");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to post comment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleCommentChange(event) {
    setComment(event.target.value);
  }

  return (
    <>
      {error && (
        <p
          id="message"
          className="has-text-danger has-text-left"
          style={{
            width: "100%",
            maxWidth: "65rem",
            marginTop: "-4rem",
            fontWeight: "500",
            color: "#b4004e", // Error red
          }}
        >
          {error}
        </p>
      )}
      <div>
        <form
          onSubmit={handleSubmit}
          className="box is-flex is-align-items-center"
          style={{
            width: "100%",
            maxWidth: "65rem",
            margin: "1rem auto",
            marginBottom: "5rem",
            padding: "1.5rem",
            backgroundColor: "#fafafa", // Light white-silver
            borderRadius: "0 0 8px 8px",
            border: "1px solid #c0c0c0", // Silver border
            borderTop: "0px",
            borderRight: "0px",
            borderLeft: "0px",
            boxShadow: "0 7px 3px rgba(0, 0, 0, 0.1)",
            color: "#333333",
            gap: "1rem",
          }}
        >
          <input
            className="input is-flex-grow-1"
            type="text"
            value={comment}
            onChange={handleCommentChange}
            placeholder="Write a comment..."
            style={{
              borderColor: "#8b45c1", // Purple
              backgroundColor: "#ffffff", // White
              color: "#4a4a4a", // Grey text
              boxShadow: "0 0 0 0.125em rgba(139, 69, 193, 0.1)", // Soft glow
            }}
          />

          <button
            type="submit"
            className="button"
            disabled={isLoading}
            style={{
              backgroundColor: "#8b45c1", // Purple
              color: "white",
              border: "none",
              minWidth: "7rem",
              fontWeight: 500,
              transition: "background-color 0.3s",
            }}
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </>
  );
}

export default CreateCommentForm;
