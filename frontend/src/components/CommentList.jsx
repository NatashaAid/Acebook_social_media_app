import { useEffect, useState } from "react";
import CommentCard from "./CommentCard";
import { getComments } from "../services/posts";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const CommentList = ({ postId, refreshFlag }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isLoggedIn, token, logoutUser, initialized } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await getComments(postId, token);

        setComments(data.comments);
      } catch (err) {
        console.error(err);
        if (err.message?.includes("Unauthorized")) {
          logoutUser();
        }
      } finally {
        setLoading(false);
      }
    };

    if (initialized && isLoggedIn && token) {
      fetchComments();
    } else if (initialized && !isLoggedIn) {
      navigate("/login");
    }
  }, [
    initialized,
    isLoggedIn,
    logoutUser,
    navigate,
    token,
    postId,
    refreshFlag,
  ]);

  if (loading) return <h1>Loading comments...</h1>;

  return (
    <section style={{}}>
      <h2 className="mt-2">Comments</h2>
      {comments.length === 0 ? (
        <p style={{ color: "#999", fontStyle: "italic" }}>No comments yet.</p>
      ) : (
        <ul
          style={{
            maxHeight: "500px",
            overflowY: "auto",
            maxWidth: "65rem",
            width: "100%",
            margin: "0 auto",
          }}
        >
          {comments.map((comment) => (
            <CommentCard
              key={comment.id}
              comment={comment}
              postId={postId}
              onCommentDeleted={(deletedId) =>
                setComments((prev) => prev.filter((c) => c.id !== deletedId))
              }
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export default CommentList;
