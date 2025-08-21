import { useEffect, useState } from "react";
import FriendCard from "./FriendCard";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { getFriendRequests } from "../services/friends";

const FriendsRequest = ({ friendRequestsList }) => {
  return (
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
        <FriendCard key={friend.id} friend={friend.requestor} requests={true} />
      ))}
    </ul>
  );
};

export default FriendsRequest;
