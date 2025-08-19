import CommentCard from "./CommentCard";

const CommentList = ({ comments }) => {

    return (
        <section>
            <h3>Comments</h3>
            <ul>
                {comments && comments.map((comment) => (
                    <CommentCard key={comment.id} comment={comment} />
                ))}
            </ul>
        </section>
    );
};

export default CommentList;