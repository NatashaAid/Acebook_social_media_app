import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getSinglePost, deletePost } from "../../services/posts";
import PostCard from "../../components/PostCard";
import CommentList from "../../components/CommentList";

import CreateCommentForm from "../../components/CreateCommentForm";

export function SinglePostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [refreshComments, setRefreshComments] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    getSinglePost(postId, token)
      .then((data) => {
        setPost(data.post);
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

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return;
  }

  const handleNewComment = () => {
    setRefreshComments((prev) => !prev);
  };

  const handleDeletePost = async () => {
    try {
      await deletePost(post.id, token);
      navigate("/posts");
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  if (loading) {
    return <h1>Loading.....</h1>;
  }

  return (
    <>
      <div className="feed" role="feed">
        {post && (
          <PostCard
            post={post}
            onDelete={handleDeletePost}
            fromSinglePostPage={true}
          />
        )}
      </div>
      {post && <CommentList postId={post.id} refreshFlag={refreshComments} />}

      {post && (
        <CreateCommentForm
          postId={post.id}
          onCommentSubmitted={handleNewComment}
        />
      )}
    </>
  );
}
