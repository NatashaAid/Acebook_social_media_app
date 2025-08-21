import FriendsList from "../../components/FriendsList";
import FriendsRequestList from "../../components/FriendsRequestList";
import SearchUser from "../../components/SearchUser";
import "./FriendsPage.css";

const FriendsPage = () => {
  return (
    <div>
      <div>
        <SearchUser />
      </div>
      <div className="is-flex is-flex-direction-row" style={{ height: "70vh" }}>
        {/* Left Side - My Friends */}
        <div
          className="is-flex is-flex-direction-column"
          style={{ width: "50%" }}
        >
          <h2
            className="has-text-centered"
            style={{ marginBottom: "6rem", fontWeight: "bold" }}
          >
            My Friends
          </h2>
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
          <h2
            className="has-text-centered"
            style={{ marginBottom: "6rem", fontWeight: "bold" }}
          >
            Friend Requests
          </h2>

          <div className="px-4">
            <FriendsRequestList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsPage;
