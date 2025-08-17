// import PostCard from "./PostCard";
// import PostList from "./PostList";
import { useState } from "react";
import "./LikeButton.css";
import { BiSolidLike } from "react-icons/bi";

const LikeButton = () => {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
  };

  return (
    <button
      className={liked ? "like-button liked" : "like-button"}
      onClick={handleLike}
    >
      <BiSolidLike />
      {liked ? "Unlike" : "Like"}
    </button>
  );
};

export default LikeButton;
