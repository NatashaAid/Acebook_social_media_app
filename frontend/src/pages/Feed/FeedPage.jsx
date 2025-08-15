import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { getPosts } from "../../services/posts";
import Post from "../../components/Post";
// import LogoutButton from "../../components/LogoutButton";
// import PostCard from "../../components/PostCard";
// import "./FeedPage.css";
import PostList from "../../components/PostList";
import profileIcon from "../../assets/profileIcon.jpg";

export function FeedPage() {
  const allPosts = [
    {
      id: 1,
      user: {
        id: 42,
        first_name: "Alice",
        last_name: "Smith",
      },
      text: "Excited to share my latest update, how is everyone doing today!",
      img_url: profileIcon,
      published_date: "2025-08-14T15:30:00+00:00",
      likes_count: 3,
      liked_by_user_ids: [7, 12, 19],
    },
    {
      id: 2,
      user: {
        id: 43,
        first_name: "Bob",
        last_name: "Johnson",
      },
      text: "Just got back from a trip to the mountains — nature is healing!",
      img_url: profileIcon,
      published_date: "2025-08-13T12:00:00+00:00",
      likes_count: 5,
      liked_by_user_ids: [2, 5, 9, 11, 15],
    },
    {
      id: 3,
      user: {
        id: 44,
        first_name: "Carol",
        last_name: "Davis",
      },
      text: "Looking for book recommendations 📚 Anyone read something great lately?",
      img_url: profileIcon,
      published_date: "2025-08-12T08:45:00+00:00",
      likes_count: 2,
      liked_by_user_ids: [8, 13],
    },
    {
      id: 4,
      user: {
        id: 45,
        first_name: "David",
        last_name: "Lee",
      },
      text: "Productivity tip: Time block your day and stick to it. Life-changing.",
      img_url: profileIcon,
      published_date: "2025-08-11T18:20:00+00:00",
      likes_count: 7,
      liked_by_user_ids: [3, 6, 10, 14, 17, 21, 25],
    },
  ];
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const loggedIn = token !== null;
    if (loggedIn) {
      getPosts(token)
        .then((data) => {
          setPosts(data.posts);
          localStorage.setItem("token", data.token);
        })
        .catch((err) => {
          console.error(err);
          navigate("/login");
        });
    }
  }, [navigate]);

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return;
  }

  return (
    <>
      {/* <h2>Posts</h2> */}
      <PostList allPosts={allPosts} />
      {/* <PostCard /> */}
      <div className="feed" role="feed">
        {posts.map((post) => (
          <Post post={post} key={post._id} />
        ))}
      </div>
      {/* <LogoutButton /> */}
    </>
  );
}
