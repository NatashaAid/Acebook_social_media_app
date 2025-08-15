// import profileIcon from "../assets/profileIcon.jpg";

const PostCard = ({ post }) => {
  // const post = {
  //   id: 1,
  //   user: {
  //     id: 42,
  //     first_name: "Alice",
  //     last_name: "Smith",
  //   },
  //   text: "Excited to share my latest update, how is everyone doing today!",
  //   img_url: profileIcon,
  //   published_date: "2025-08-14T15:30:00+00:00",
  //   likes_count: 3,
  //   liked_by_user_ids: [7, 12, 19],
  // };

  return (
    <li
      key={post.id}
      className="box is-flex"
      style={{
        maxWidth: "40rem",
        width: "100%",
        margin: "1rem auto",
        padding: "1.5rem",
        backgroundColor: "#ffffff",
        borderRadius: "8px",
        border: "1px solid #c0c0c0",
        boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
        color: "#333333",
      }}
    >
      {/* Profile Image */}
      <div className="mr-4">
        <figure className="image is-64x64">
          <img
            src={post.img_url}
            alt="Profile"
            className="is-rounded"
            style={{ border: "2px solid #7B3FBF" }}
          />
        </figure>
      </div>

      {/* Post Content */}
      <div
        className="is-flex is-flex-direction-column is-justify-content-start has-text-left"
        style={{ flex: 1 }}
      >
        <p
          className="has-text-weight-semibold mb-0 has-text-left p-0"
          style={{ color: "#7B3FBF" }}
        >
          {post.user.first_name} {post.user.last_name}
        </p>
        <p
          className="is-size-7 has-text-black mb-0 has-text-left p-0"
          style={{ color: "#a0a0a0" }}
        >
          {new Date(post.published_date).toLocaleString()}
        </p>
        <p className="mb-1 has-text-black has-text-left p-0 ">{post.text}</p>

        <p
          className="is-size-7 mb-2 has-text-left p-0"
          style={{ color: "#666666" }}
        >
          {post.likes_count} {post.likes_count === 1 ? "Like" : "Likes"}
        </p>

        <div className="buttons">
          <button
            className="button is-small"
            style={{
              backgroundColor: "#7B3FBF",
              color: "#fff",
              border: "none",
            }}
          >
            Like
          </button>
          <button
            className="button is-small"
            style={{
              backgroundColor: "#c0c0c0",
              color: "#333",
              border: "none",
            }}
          >
            Comment
          </button>
        </div>
      </div>
    </li>
  );
};

export default PostCard;
