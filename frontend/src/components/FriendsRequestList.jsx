import { useEffect, useState } from "react";
import FriendCard from "./FriendCard";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { getFriendRequests } from "../services/friends";

const FriendsRequest = ({ setFriendRequestsList, friendRequestsList }) => {
  return (
    <>
      {friendRequestsList.length == 0 && (
        <h2 style={{ color: "#999", fontStyle: "italic", marginTop: "2rem" }}>
          No Friend Requests
        </h2>
      )}
      <ul
        style={{
          maxHeight: "500px",
          overflowY: "auto",
          paddingRight: "1rem",
          scrollbarWidth: "thin !important",
          scrollbarColor: "#8b45c1 #f1f1f1 !important",
        }}
      >
        {friendRequestsList.map((friend) => (
          <FriendCard
            requestId={friend.id}
            key={friend.id}
            friend={friend.requestor}
            requests={true}
            setFriendRequestsList={setFriendRequestsList}
          />
        ))}
      </ul>
    </>
  );
};

export default FriendsRequest;
