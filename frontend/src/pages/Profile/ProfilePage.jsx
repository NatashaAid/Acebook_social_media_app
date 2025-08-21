import { useEffect, useState } from "react";
import ProfileBanner from "../../components/ProfileBanner";
import { getPosts } from "../../services/posts";
import PostList from "../../components/PostList";
import "./ProfilePage.css";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";

const ProfilePage = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isLoggedIn, token, logoutUser, initialized, user } = useUser();

  useEffect(() => {
    const fetchMyPosts = async () => {
      //

      // const token = localStorage.getItem("token");
      // const loggedIn = token !== null;

      // if (!loggedIn) {
      //   navigate("/login");
      //   return;
      // }

      try {
        const data = await getPosts(token, "me");
        setPosts(data.posts);
        localStorage.setItem("token", data.token);
      } catch (err) {
        if (err.message && err.message.includes("Unauthorized")) {
          logoutUser();
        }
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    // Wait for context to initialize
    if (!initialized) {
      return;
    }

    // Check both user AND token
    if (!user || !token) {
      navigate("/login");
      return;
    }

    fetchMyPosts();
  }, [navigate, logoutUser, initialized, isLoggedIn, token, user]);
  //

  if (!initialized || !user) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <ProfileBanner />
      {Array.isArray(posts) && posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <h1>No Posts</h1>
      )}
    </>
  );
};

export default ProfilePage;
