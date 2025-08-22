import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import { getAllFriends } from "../services/friends";
import FriendCard from "./FriendCard";
import { useNavigate } from "react-router-dom";

const FriendsList = ({ friendRequestsList }) => {
  const { user, initialized, token } = useUser();
  const [friendsList, setFriendsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);

    async function fetchAllFriends() {
      try {
        const data = await getAllFriends(token, user.id);
        localStorage.setItem("token", data.token);

        setFriendsList(data.friends);
      } catch (error) {
        console.log(error.message);
        if (error.message.includes("Unauthorized — please log in again.")) {
          navigate("/");
        } else {
          setError("Failed to fetch friends. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    }

    if (!initialized) return;

    if (!user || !token) {
      navigate("/");
      return;
    }

    fetchAllFriends();
  }, [initialized, token, user, navigate, friendRequestsList]);
  console.log(friendsList);

  return (
    <>
      {friendsList.length == 0 && (
        <h2 style={{ color: "#999", fontStyle: "italic", marginTop: "2rem" }}>
          No Friends
        </h2>
      )}
      <ul
        style={{
          maxHeight: "500px",
          overflowY: "auto",
          paddingRight: "1rem",
        }}
      >
        {friendsList.map((friend) => (
          <FriendCard
            setFriendsList={setFriendsList}
            key={friend.id}
            friend={friend}
            requests={false}
          />
        ))}
      </ul>
    </>
  );
};

export default FriendsList;
