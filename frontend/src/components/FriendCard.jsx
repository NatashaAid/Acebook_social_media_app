import profileIcon from "../assets/profileIcon.jpg";

const FriendCard = ({ friend, requests }) => {
  return (
    <div
      className="is-flex is-align-items-center is-justify-content-space-between mb-4 pb-4"
      style={{
        borderBottom: "1px solid #e2e8f0",
        padding: "1.5rem",
        borderRadius: "1rem",
        background: "linear-gradient(135deg, #ffffff 0%, #fafbfc 100%)",
        transition: "all 0.3s ease",
        boxShadow: "0 2px 8px rgba(139, 69, 193, 0.05)",
      }}
    >
      <div
        className="is-flex is-align-items-center"
        style={{ justifyContent: "flex-start" }}
      >
        <img
          src={profileIcon}
          alt=""
          style={{
            width: "5rem",
            height: "5rem",
            borderRadius: "50%",
            border: "2px solid #8b45c1",
            boxShadow: "0 4px 12px rgba(139, 69, 193, 0.2)",
            marginRight: "1rem", // Add spacing between image and name
          }}
        />
        <p
          style={{
            color: "#4a5568",
            fontSize: "1.1rem",
            fontWeight: "500",
            margin: "0",
          }}
        >
          {friend.first_name} {friend.last_name}
        </p>
      </div>

      {requests ? (
        <div className="is-flex" style={{ gap: "0.75rem" }}>
          <button
            className="button is-small custom-add-button "
            style={{
              color: "white",
              borderRadius: "0.75rem",
              padding: "0.5rem 1.25rem",
              fontWeight: "500",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 8px rgba(139, 69, 193, 0.3)",
            }}
          >
            Accept
          </button>
          <button
            className="button is-small custom-add-button"
            style={{
              color: "#ffffffff",
              borderRadius: "0.75rem",
              padding: "0.5rem 1.25rem",
              fontWeight: "500",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 8px rgba(192, 192, 192, 0.3)",
            }}
          >
            Decline
          </button>
        </div>
      ) : (
        <button
          className="button is-small custom-add-button"
          style={{
            color: "white",
            borderRadius: "0.75rem",
            padding: "0.5rem 1rem",
            fontWeight: "500",
            fontSize: "0.690rem",
            transition: "all 0.3s ease",
            boxShadow: "0 2px 8px rgba(108, 117, 125, 0.3)",
          }}
        >
          Remove Friend
        </button>
      )}
    </div>
  );
};

export default FriendCard;
