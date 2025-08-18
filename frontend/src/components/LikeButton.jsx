// import { useState } from "react";
import "./LikeButton.css";
import { BiSolidLike } from "react-icons/bi";

// const LikeButton = ({ likes, onLike}) => {
//   const [liked, setLiked] = useState(false);

//   const handleLike = () => {
//     setLiked(!liked);
//     onLike();
//   };

//   return (
//     <button
//       className={liked ? "like-button liked" : "like-button"}
//       onClick={handleLike}
//     >
//       <BiSolidLike className="like-icon" />
//       {liked ? "Unlike" : "Like"} {likes}
//     </button>
//   );
// };

// export default LikeButton;



const LikeButton = ({ liked, onLike }) => (
  <button
    className={liked ? "like-button liked" : "like-button"}
    onClick={onLike}
  >
    <BiSolidLike className="like-icon" />
  </button>
);

export default LikeButton;