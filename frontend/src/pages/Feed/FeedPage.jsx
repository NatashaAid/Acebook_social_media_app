import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPosts } from "../../services/posts";
import PostList from "../../components/PostList";

export function FeedPage() {
  const [posts, setPosts] = useState([]);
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
      }
    };

    fetchPosts();
  }, [navigate]);

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return;
  }
  return (
    <>
      {Array.isArray(posts) && posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <h1>No Posts</h1>
      )}
    </>
  );
}
