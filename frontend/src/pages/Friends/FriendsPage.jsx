import FriendsList from "../../components/FriendsList";
import FriendsRequestList from "../../components/FriendsRequestList";
import SearchUser from "../../components/SearchUser";
import "./FriendsPage.css";
import { Users } from "lucide-react";
import { UserCheck, Clock } from "lucide-react";

// Example usage

const FriendsPage = () => {
  return (
    <div>
      <div>
        <SearchUser />
      </div>
      <div
        className="is-flex is-flex-direction-row"
        style={{ height: "70vh", marginBottom: "20rem" }}
      >
        {/* Left Side - My Friends */}
        <div
          className="is-flex is-flex-direction-column"
          style={{ width: "50%" }}
        >
          <div
            className="is-flex is-align-items-center is-justify-content-center"
            style={{
              marginBottom: "6rem",
              gap: "0.75rem",
              fontWeight: "bold",
              color: "#5B21B6",
            }}
          >
            <h2 style={{ margin: 0 }}>My Friends</h2>
            <Users size={24} color="#5B21B6" />
          </div>

          <div className="px-4">
            <FriendsList />
          </div>
        </div>

        {/* Center Divider Line */}
        <div
          style={{
            borderLeft: "1px solid #6b72802e",
            boxShadow: "0px 0 10px rgba(139, 69, 193, 0.5)",
            marginTop: "2rem",
            marginLeft: "1rem",
            marginRight: "1rem",
          }}
        ></div>

        {/* Right Side - Friend Requests */}
        <div
          className="is-flex is-flex-direction-column"
          style={{ width: "50%" }}
        >
          <div
            className="is-flex is-align-items-center is-justify-content-center"
            style={{
              marginBottom: "6rem",
              gap: "0.75rem",
              fontWeight: "bold",
              color: "#5B21B6",
            }}
          >
            <h2 style={{ margin: 0 }}>Friend Requests</h2>
            <UserCheck size={24} color="#5B21B6" />
          </div>

          <div className="px-4">
            <FriendsRequestList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsPage;
