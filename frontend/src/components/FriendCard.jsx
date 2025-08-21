import profileIcon from "../assets/profileIcon.jpg";

const FriendCard = ({ friend, requests }) => {
  return (
    <div
      className="is-flex is-align-items-center mb-6 pb-4 is-justify-content-space-between"
      style={{ borderBottom: "1px solid #6b72802e" }}
    >
      <div className="is-flex">
        <img
          src={profileIcon}
          alt=""
          style={{
            width: "5rem",
            height: "5rem",
            borderRadius: "50%",
            border: "1px solid grey",
          }}
        />
        <p style={{ color: "grey" }}>
          {friend.first_name} {friend.last_name}
        </p>
      </div>
      {requests ? (
        <div>
          <button className="ml-6 custom-friends-button">Accept</button>
          <button className="ml-6 custom-friends-button">Decline</button>
        </div>
      ) : (
        <button className="is-size-8 custom-friends-button">
          Remove Friend
        </button>
      )}
    </div>
  );
};

export default FriendCard;
