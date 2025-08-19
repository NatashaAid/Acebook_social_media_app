const CommentCard = ({ comment }) => {

    return (
        <li style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0", listStyle: "none" }}>
            <p>
                <strong>{comment.user.first_name} {comment.user.last_name}</strong>
            </p>
            <p>{comment.text}</p>
            <p style={{ fontSize: "0.8em", color: "#666" }}>
                {new Date(comment.published_date).toLocaleString()}
            </p>
        </li>
    );
};

export default CommentCard;