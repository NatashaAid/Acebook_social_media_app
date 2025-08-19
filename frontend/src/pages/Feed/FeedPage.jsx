import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPosts } from "../../services/posts";
import PostList from "../../components/PostList";
import CreatePost from "../../components/CreatePost";
import "./FeedPage.css";

export function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate();


  useEffect(() => {
    const fetchPosts = async () => {
      const token = localStorage.getItem("token");
      const loggedIn = token !== null;

      if (!loggedIn) {
        navigate("/login");
        return;
      }

      try {
        const data = await getPosts(token);
        setPosts(data.posts);
        localStorage.setItem("token", data.token);
      } catch (err) {
        console.error(err);
        navigate("/login");
      } finally{
        setLoading(false)
      }
    };



    fetchPosts();
  }, [navigate]);

  console.log(posts);

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return;
  }
  if (loading){
      return <h1>Loading.....</h1>
    }
  return (
    <div>
      <CreatePost setPosts={setPosts} />
      {Array.isArray(posts) && posts.length > 0 ? (
        <PostList posts={posts} setPosts={setPosts} />
      ) : (
        <h1>No Posts</h1>
      )}
    </div>
  );
}
