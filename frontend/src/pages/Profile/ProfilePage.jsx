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
  const { isLoggedIn, token, logoutUser, initialized } = useUser();

  useEffect(() => {
    const fetchMyPosts = async () => {
      //

      const token = localStorage.getItem("token");
      const loggedIn = token !== null;

      if (!loggedIn) {
        navigate("/login");
        return;
      }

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

    if (initialized && isLoggedIn && token) {
      fetchMyPosts();
    } else if (initialized && !isLoggedIn) {
      navigate("/login");
    }
  }, [navigate, logoutUser, initialized, isLoggedIn, token]);
  //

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
