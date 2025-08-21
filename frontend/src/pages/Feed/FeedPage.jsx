import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPosts } from "../../services/posts";
import PostList from "../../components/PostList";
import CreatePost from "../../components/CreatePost";
import "./FeedPage.css";
import { useUser } from "../../context/UserContext";

export function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { isLoggedIn, token, logoutUser, initialized, user } = useUser();
  console.log(user);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getPosts(token);
        setPosts(data.posts);
        localStorage.setItem("token", data.token);
      } catch (err) {
        console.log(err);

        if (err.message && err.message.includes("Unauthorized")) {
          logoutUser();
        }
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (initialized && isLoggedIn && token) {
      fetchPosts();
    } else if (initialized && !isLoggedIn) {
      navigate("/login");
    }
  }, [initialized, isLoggedIn, logoutUser, navigate, token]);

  if (loading) {
    return <h1>Loading.....</h1>;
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
