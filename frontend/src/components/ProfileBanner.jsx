import profileIcon from "../assets/profileIcon.jpg";

const ProfileBanner = () => {
  const userStr = localStorage.getItem("user");
  const user = JSON.parse(userStr);
  console.log(user, "Banner.jsx");

  return (
    <div
      className="custom-border-bottom"
      style={{
        display: "flex",
        alignItems: "center",
        marginTop: "4rem",
        padding: "2rem",
        backgroundColor: "#ffffff", // White background
        marginBottom: "10rem",
        // boxShadow:
        //   "0 -4px 6px rgba(123, 63, 191, 0.1), 0 4px 6px rgba(123, 63, 191, 0.1)",
      }}
    >
      <img
        style={{
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          border: "4px solid #6b72802e",
          marginRight: "2rem",
          boxShadow: "0 8px 16px rgba(0, 0, 0, 0.15)",
        }}
        src={profileIcon}
        alt="Profile"
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          textAlign: "left",
          flex: 1,
        }}
      >
        <h2
          style={{
            color: "#6b7280", // Grey text
            marginLeft: "1rem",
            fontSize: "1.9rem",
            fontWeight: "bold",
            marginBottom: "1rem",
            textShadow: "0 2px 4px rgba(123, 63, 191, 0.2)",
          }}
        >
          {user.first_name} {user.last_name}
        </h2>
        <h3
          style={{
            color: "#6b7280", // Grey text
            fontSize: "1.125rem",
            fontWeight: "400",
            lineHeight: "1.6",
            maxWidth: "100%",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.05)", // Inner shadow
          }}
        >
          {user.bio}
        </h3>
        <div
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            marginTop: "3rem",
          }}
        >
          <button className="custom-button">View Photos</button>
          <button className="custom-button">Edit Profile</button>
          <button className="custom-button">Activity Log</button>
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;
