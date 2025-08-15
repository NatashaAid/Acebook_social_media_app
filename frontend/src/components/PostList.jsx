import PostCard from "./PostCard";

const PostList = ({ allPosts }) => {
  return (
    <ul>
      {allPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ul>
  );
};

export default PostList;
