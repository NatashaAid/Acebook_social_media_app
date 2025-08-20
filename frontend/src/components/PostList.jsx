import PostCard from "./PostCard";

const PostList = ({ posts, setPosts }) => {
  return (
    <ul>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} setPosts={setPosts} />
      ))}
    </ul>
  );
};

export default PostList;
