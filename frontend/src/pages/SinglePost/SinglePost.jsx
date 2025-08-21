import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getSinglePost } from "../../services/posts";
import PostCard from "../../components/PostCard";
import CommentList from "../../components/CommentList";

import CreateCommentForm from "../../components/CreateCommentForm";
import { DeletePost } from "../../services/posts";

export function SinglePostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]); // added state for comments
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);


  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return;
    }
  })();

  useEffect(() => {
    const token = localStorage.getItem("token");
    getSinglePost(postId, token)
      .then((data) => {
        setPost(data.post);
        setComments(data.post.comments); // set initial comments for the post
        localStorage.setItem("token", data.token);
      })
      .catch((err) => {
        console.error(err);
        navigate("/login");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate, postId]);

  const handleNewComment = (newComment) => {

    setComments((prevComments) => [newComment, ...prevComments]);
  }

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return;
  }

  if (loading) {
    return <h1>Loading.....</h1>;
  }

  const handleDeletePost = async () => {
  try {
    await DeletePost(post.id, token);
    navigate("/posts");
  } 
  catch (error) {
    console.error("Failed to delete post:", error);
  }
};
  return (
    <>
      <div className="feed" role="feed">
        {post && (<PostCard post={post} onDelete={handleDeletePost} />)}
      </div>

      {post && (
        <CreateCommentForm
          postId={post.id}
          onCommentSubmitted={handleNewComment}
        />
      )}

      {}
      <CommentList 
      postId={post?.id ?? postId}
        currentUser={currentUser}
        />
      {/* <LogoutButton /> */}
    </>
  );
}
