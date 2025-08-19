import { useState } from "react";
import { createComment } from "../services/posts";

function CreateCommentForm( {postId, onCommentSubmitted} ) {

    // export function CreateCommentForm() {
    const [comment, setComment] = useState("")
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        if (!comment) {
            setError("Please enter a comment");
            // setErrorColor("#ff4d4d");
            return;
        }
        
        setIsLoading(true);

        const token = localStorage.getItem("token");

        try {
            const newComment = await createComment(postId, comment, token);

            onCommentSubmitted(newComment.comment)

            setComment("");
            setError("");

        } catch (err) {

            console.error(err);
            setError("Failed to post comment. Please try again.");

        } finally {
            setIsLoading(false);
        }

        
        }

    function handleCommentChange(event) {
        setComment(event.target.value);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={comment}
                    onChange={handleCommentChange}
                />
                
                {error && 
                <p 
                    id="message">{error}
                
                </p>}

                
                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Submitting..." : "Submit"}
                </button>

            </form>
        </div>
    );
}


export default CreateCommentForm;