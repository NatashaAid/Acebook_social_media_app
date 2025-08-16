import PostCard from "./PostCard";

const PostList = ({ posts }) => {
  return (
    <ul>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ul>
  );
};

export default PostList;
