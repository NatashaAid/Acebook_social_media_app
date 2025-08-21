import { useNavigate } from "react-router-dom";
import profileIcon from "../assets/profileIcon.jpg";
import DeleteButton from "./DeleteButton";
import { deleteComment } from "../services/posts";

const CommentCard = ({ comment, postId, onCommentDeleted }) => {
    const navigate = useNavigate();
    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;

    // Show delete button only for the comment's author
    const showDelete = user && user.id === comment.user.id;

    const handleDelete = async () => {
        try {
        await deleteComment(postId, comment.id, localStorage.getItem("token"));
        if (onCommentDeleted) {
            onCommentDeleted(comment.id);
        }
        } catch (err) {
        console.error(err);
        alert("Failed to delete comment.");
        }
    };

return (
    <li
      key={comment.id}
        className="box is-flex"
        style={{
        maxWidth: "65rem",
        width: "100%",
        margin: "1rem auto",
        marginBottom: "2rem",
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
        <div className="mr-4">
            <img
            src={comment.user.profile_picture_url || profileIcon}
            alt="Profile"
            className="is-rounded"
            style={{
                width: "4.5rem",
                height: "4.5rem",
                marginRight: "1rem",
                borderRadius: "50%",
                objectFit: "cover",
                border: "1px black solid",
            }}
            />
        </div>

        <div className="is-flex is-flex-direction-column is-justify-content-start has-text-left" style={{ flex: 1 }}>
            <div onClick={() => navigate(`/users/${comment.user.id}`)} className="mb-2" style={{ cursor: "pointer" }}>
            <p className="has-text-weight-semibold mb-0 has-text-left p-0 is-size-6" style={{ color: "#7B3FBF" }}>
                {comment.user.first_name} {comment.user.last_name}
            </p>
            <p className="is-size-9 has-text-black mb-1 has-text-left p-0" style={{ color: "#a0a0a0" }}>
                {new Date(comment.created_at).toLocaleString()}
            </p>
            <p className="mb-2 has-text-black has-text-left p-0">{comment.text}</p>
            </div>

            {/* Comment Actions */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {showDelete && <DeleteButton onDelete={handleDelete} />}
            </div>
        </div>
        </li>
    );
};

export default CommentCard;
