import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getSinglePost } from "../../services/posts";
import PostCard from "../../components/PostCard";

export function SinglePostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading]= useState(true)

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
      .finally(()=>{
        setLoading(false);
      })
  }, [navigate, postId]);

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return;
  }
  
  if (loading){
      return <h1>Loading.....</h1>
    }
  return (
    <>
      <h2>Post</h2>

      <div className="feed" role="feed">
        {post && <PostCard post={post} />}
      </div>
      {/* <LogoutButton /> */}
    </>
  );
}
