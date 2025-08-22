import { useNavigate } from "react-router-dom";
import profileIcon from "../assets/profileIcon.jpg";
import LikeButton from "./LikeButton";
import { useState } from "react";
import { likePost, unlikePost } from "../services/posts";

import { MessageSquare } from "lucide-react";

import DeleteButton from "./DeleteButton";
import { deletePost } from "../services/posts";

const PostCard = ({ post, setPosts, onDelete, fromSinglePostPage }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [likes, setLikes] = useState(post.likes_count || 0);
  const [liked, setLiked] = useState(
    post.liked_by_user_ids?.includes(post.user.id) || false
  );
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;
  const showDelete = user && user.id === post.user.id;

  const handleLike = async () => {
    if (!liked) {
      const newLikes = await likePost(post.id, token);
      setLikes(newLikes);
      setLiked(true);
    } else {
      const newLikes = await unlikePost(post.id, token);
      setLikes(newLikes);
      setLiked(false);
    }
  };

  const handleDeletePost = async () => {
    if (onDelete) {
      await onDelete(post.id);
    }

    try {
      await deletePost(post.id, token);
      if (setPosts) {
        setPosts((prev) => prev.filter((p) => p.id !== post.id));
      }
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  return (
    // <li
    //   key={post.id}
    //   className="box is-flex"
    //   style={{
    //     maxWidth: "60rem",
    //     width: "100%",
    //     margin: "1rem auto",
    //     marginBottom: "5rem",
    //     padding: "1.5rem",
    //     backgroundColor: "#ffffff",
    //     borderRadius: "0px 0px 8px 8px",
    //     border: "1px solid #c0c0c0",
    //     borderTop: "0px",
    //     borderRight: "0px",
    //     borderLeft: "0px",
    //     boxShadow: "0 7px 3px rgba(0, 0, 0, 0.1)",
    //     color: "#333333",
    //   }}
    // >
    //   {/* Profile Image */}
    //   <div className="mr-4">
    //     <figure className="image is-64x64">
    //       <img
    //         src={profileIcon}
    //         alt="Profile"
    //         className="is-rounded"
    //         style={{
    //           border: "2px solid #7B3FBF",
    //           width: "4rem",
    //           height: "4rem",
    //         }}
    //       />
    //     </figure>
    //   </div>

    //   {/* Post Content */}
    //   <div
    //     className="is-flex is-flex-direction-column is-justify-content-start has-text-left"
    //     style={{ flex: 1 }}
    //   >
    //     <div onClick={() => navigate(`/posts/${post.id}`)} className="mb-3">
    //       {" "}
    //       <p
    //         className="has-text-weight-semibold mb-0 has-text-left p-0"
    //         style={{ color: "#7B3FBF" }}
    //       >
    //         {post.user.first_name} {post.user.last_name}
    //       </p>
    //       <p
    //         className="is-size-7 has-text-black mb-0 has-text-left p-0"
    //         style={{ color: "#a0a0a0" }}
    //       >
    //         {new Date(post.published_date).toLocaleString()}
    //       </p>
    //       <p className="mb-1 has-text-black has-text-left p-0 ">{post.text}</p>
    //       <p
    //         className="is-size-7 mb-2 has-text-left p-0"
    //         style={{ color: "#666666" }}
    //       >
    //         {post.likes_count} {post.likes_count === 1 ? "Like" : "Likes"}
    //       </p>
    //     </div>

    //     <div className="buttons">
    //       <button
    //         className="button is-small"
    //         style={{
    //           backgroundColor: "#7B3FBF",
    //           color: "#fff",
    //           border: "none",
    //         }}
    //       >
    //         Like
    //       </button>
    //       <button
    //         className="button is-small"
    //         style={{
    //           backgroundColor: "#c0c0c0",
    //           color: "#333",
    //           border: "none",
    //         }}
    //       >
    //         Comment
    //       </button>
    //     </div>
    //   </div>
    // </li>
    <li
      key={post.id}
      className="box is-flex"
      style={{
        maxWidth: "65rem",
        width: "100%",
        margin: "1rem auto",
        marginBottom: fromSinglePostPage ? "0" : "5rem", // 👈 Conditional style
        padding: "1.5rem",
        backgroundColor: "#fafafaff",
        borderRadius: "0px 0px 8px 8px",
        border: "1px solid #c0c0c0",
        borderTop: "0px",
        borderRight: "0px",
        borderLeft: "0px",
        boxShadow: "0 7px 3px rgba(0, 0, 0, 0.1)",
        color: "#333333",
      }}
    >
      {/* Profile Image */}
      <div className="mr-4">
        <img
          src={post.user.profile_pic}
          alt="Profile"
          className="is-rounded"
          style={{
            width: "5rem",
            height: "5rem",
            marginRight: "1rem",
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid #8b45c1",
          }}
        />
      </div>

      {/* Post Content */}
      <div
        className="is-flex is-flex-direction-column is-justify-content-start has-text-left"
        style={{ flex: 1 }}
      >
        <div onClick={() => navigate(`/posts/${post.id}`)} className="mb-3">
          <p
            className="has-text-weight-semibold mb-0 has-text-left p-0 is-size-6"
            style={{ color: "#7B3FBF" }}
          >
            {post.user.first_name} {post.user.last_name}
          </p>
          <p
            className="is-size-9 mb-0 has-text-left p-0"
            style={{ color: "#575757ff" }}
          >
            {new Date(post.published_date).toLocaleDateString()}
          </p>
          <p
            style={{ fontSize: "1rem" }}
            className="mb-3 has-text-black has-text-left p-0"
          >
            {post.text}
          </p>

          {/* Post Image */}
          {post.image_url && (
            <div className="mb-3">
              <figure className="image">
                <img
                  src={post.image_url}
                  alt="Post content"
                  style={{
                    borderRadius: "8px",
                    maxHeight: "400px",
                    width: "100%",
                    objectFit: "cover",
                    border: "1px solid #e0e0e0",
                  }}
                />
              </figure>
            </div>
          )}

          <p
            className="mb-2 has-text-left p-0"
            style={{ color: "#666666", fontSize: "0.8rem" }}
          >
            {likes} {likes === 1 ? "Like" : "Likes"}
          </p>
        </div>
        {/* 
        <div className="buttons">
          <LikeButton liked={liked} onLike={handleLike} />
          <button
            onClick={() => navigate(`/posts/${post.id}`)}
            className="button is-small"
            style={{
              backgroundColor: "#c0c0c0",
              color: "#3d3a3aff",
              border: "none",
            }}
          >
            Comment
          </button>

        </div> */}
        <div
          className="buttons"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            margin: "0",
            padding: "0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <LikeButton liked={liked} onLike={handleLike} />
          </div>
          {/* <button
            onClick={() => navigate(`/posts/${post.id}`)}
            className="button is-small"
            style={{
              backgroundColor: "#c0c0c0",
              color: "#3d3a3aff",
              border: "none",
              marginTop: "0.5rem",
            }}
          >
            Comment
          </button> */}
          <MessageSquare
            className="comment-icon"
            onClick={() => navigate(`/posts/${post.id}`)}
          />

          {showDelete && <DeleteButton onDelete={handleDeletePost} />}
        </div>
      </div>
    </li>
  );
};

export default PostCard;
