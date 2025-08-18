import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPosts } from "../../services/posts";
import PostList from "../../components/PostList";
import CreatePost from "../../components/CreatePost";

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

  const refreshPosts = async () => {
    const data = await getPosts(token);
    setPosts(data.posts);
  };

  return (
    <>
      <CreatePost token={token} onPostCreated={refreshPosts} />
      
      {Array.isArray(posts) && posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <h1>No Posts</h1>
      )}
    </div>
  );
}
