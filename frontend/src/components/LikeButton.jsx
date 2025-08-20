import "./LikeButton.css";
import { BiSolidLike } from "react-icons/bi";
import { Heart, ThumbsUp, Star } from "lucide-react";

const LikeButton = ({ liked, onLike }) => (
  <button
    className={liked ? "like-button liked" : "like-button"}
    onClick={onLike}
  >
    <ThumbsUp
      size={24}
      color={liked ? "#4C1D95" : "gray"}
      fill={liked ? "#4C1D95" : "none"}
    />
  </button>
);

export default LikeButton;
