import "./LikeButton.css";
import { BiSolidLike } from "react-icons/bi";

const LikeButton = ({ liked, onLike }) => (
  <button
    className={liked ? "like-button liked" : "like-button"}
    onClick={onLike}
  >
    <BiSolidLike className="like-icon" />
  </button>
);

export default LikeButton;
