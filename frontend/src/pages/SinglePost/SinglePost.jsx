import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getSinglePost } from "../../services/posts";
import PostCard from "../../components/PostCard";

import CreateCommentForm from "../../components/CreateCommentForm";

export function SinglePostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    const token = localStorage.getItem("token");
    getSinglePost(postId, token)
      .then((data) => {
        console.log(data);
        setPost(data.post);
        localStorage.setItem("token", data.token);
      })
      .catch((err) => {
        console.error(err);
        navigate("/login");
      });
  }, [navigate, postId]);

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return;
  }

  return (
    <>
      <h2>Post</h2>

      <div className="feed" role="feed">
        {post && <PostCard post={post} />}
      </div>

      <div className="feed" role="feed">
        {post && <CreateCommentForm postId={postId} />}
      </div>



      {/* <LogoutButton /> */}
    </>
  );
}
