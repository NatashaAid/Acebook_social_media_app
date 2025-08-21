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
    }, [initialized, isLoggedIn, logoutUser, navigate, token, postId, refreshFlag]);

    if (loading) return <h1>Loading comments...</h1>;

    return (
        <section style={{ marginTop: "2rem" }}>
      <h3
        style={{
        fontSize: "1.5rem",
        fontWeight: "700",
        color: "#7B3FBF",
        borderBottom: "2px solid #7B3FBF",
        paddingBottom: "0.5rem",
        marginBottom: "1rem",
        }} >
        Comments
      </h3>
        <ul>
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
        </section>
    );
    };


    export default CommentList;
