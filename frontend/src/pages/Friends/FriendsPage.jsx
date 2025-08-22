import FriendsList from "../../components/FriendsList";
import FriendsRequestList from "../../components/FriendsRequestList";
import SearchUser from "../../components/SearchUser";
import "./FriendsPage.css";
import { useEffect, useState } from "react";
import { useUser } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import { getFriendRequests } from "../../services/friends";

import { Users } from "lucide-react";
import { UserCheck, Clock } from "lucide-react";

const FriendsPage = () => {
  const [friendRequestsList, setFriendRequestsList] = useState([]);
  const navigate = useNavigate();
  const { user, initialized, token } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    async function fetchFriendRequests() {
      //

      try {
        const data = await getFriendRequests(token, user.id);
        localStorage.setItem("token", data.token);
        console.log(data);

        const validRequests = data.friend_requests.filter(
          (friendReq) => friendReq.status === "pending"
        );

        setFriendRequestsList(validRequests);
      } catch (error) {
        console.log(error.message);
        if (error.message.includes("Unauthorized — please log in again.")) {
          navigate("/");
        } else {
          setError("Failed to fetch Friend Requests Please try again.");
        }
      } finally {
        setLoading(false);
      }
    }

    // Wait for context to initialize
    if (!initialized) {
      return;
    }

    // Check both user AND token
    if (!user || !token) {
      navigate("/");
      return;
    }

    fetchFriendRequests();
  }, [initialized, token, user, navigate]);
  console.log(friendRequestsList, "line52");

  return (
    <div>
      <div>
        <SearchUser friendRequestsList={friendRequestsList} />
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
            <FriendsList friendRequestsList={friendRequestsList} />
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
            <FriendsRequestList
              setFriendRequestsList={setFriendRequestsList}
              friendRequestsList={friendRequestsList}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsPage;
