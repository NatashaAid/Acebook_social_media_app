import FriendCard from "./FriendCard";

const FriendsRequest = () => {
  const friends = [
    {
      firstName: "Alice",
      lastName: "Johnson",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
      firstName: "Bob",
      lastName: "Smith",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    {
      firstName: "Clara",
      lastName: "Davis",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    {
      firstName: "David",
      lastName: "Nguyen",
      image: "https://randomuser.me/api/portraits/men/4.jpg",
    },
    {
      firstName: "Ella",
      lastName: "Martinez",
      image: "https://randomuser.me/api/portraits/women/5.jpg",
    },
  ];
  return (
    <ul
      style={{
        maxHeight: "500px",
        overflowY: "auto",
        paddingRight: "1rem",
      }}
    >
      {friends.map((friend) => (
        <FriendCard key={friend.firstName} friend={friend} requests={true} />
      ))}
    </ul>
  );
};

export default FriendsRequest;
