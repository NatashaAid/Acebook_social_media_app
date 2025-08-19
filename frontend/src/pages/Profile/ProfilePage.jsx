import { useEffect, useState } from "react";
import ProfileBanner from "../../components/ProfileBanner";
import { getPosts } from "../../services/posts";
import PostList from "../../components/PostList";
import "./ProfilePage.css";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  //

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
        console.error(err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchMyPosts();
  }, [navigate]);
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
