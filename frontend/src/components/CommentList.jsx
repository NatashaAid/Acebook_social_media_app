import { useEffect, useState } from "react";
import LikeButton from "./LikeButton";
import profileIcon from "../assets/profileIcon.jpg";
import { getComments } from "../services/posts";

const CommentList = ({ postId, currentUser}) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const token = localStorage.getItem("token");

  getComments(postId, token)
    .then((data) => {
      setComments(data.comments || []);
    })
    .catch((err) => {
      console.error("Error fetching comments:", err);
    })
    .finally(() => {
      setLoading(false);
    });
}, [postId]);

  if (loading) return <p>Loading comments...</p>;
  if (comments.length === 0) return <p>No comments yet! Be the first to post!</p>;

return (
    <section className="comments-section">
      <h3>Comments</h3>
      <ul className="comments-list">
        {comments.map((comment) => (
          <li key={comment.id} className="comment-card">
            <div className="comment-header">
              <img
                src={profileIcon}
                alt={`${comment.user.first_name} ${comment.user.last_name}`}
                className="comment-profile-pic"
              />
              <span className="comment-author">
                {comment.user.first_name} {comment.user.last_name}
              </span>
              <span className="comment-timestamp">
                {new Date(comment.created_at).toLocaleString()}
              </span>
            </div>

            <p className="comment-text">{comment.text}</p>

            <div className="comment-actions">
              {}
              <LikeButton
                liked={comment.liked_by_user_ids.includes(currentUser?.id)}
                onLike={() => console.log("Like comment", comment.id)}
              />
              <span>{comment.likes_count}</span>

              {}
              {currentUser?.id === comment.user.id && (
                <button
                  className="delete-button"
                  onClick={() => console.log("Delete comment", comment.id)}
                >
                  Delete
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CommentList;