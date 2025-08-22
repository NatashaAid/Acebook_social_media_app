import PostCard from "./PostCard";

const PostList = ({ posts, setPosts }) => {
  return (
    <ul>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          setPosts={setPosts}
          fromSinglePostPage={false}
        />
      ))}
    </ul>
  );
};

export default PostList;
