import profileIcon from "../assets/profileIcon.jpg";

const ProfileBanner = () => {
  return (
    <div
      className=""
      style={{
        display: "flex",
        alignItems: "center",
        marginTop: "2rem",
        padding: "2rem",
        borderBottom: "2px solid #e5e7eb", // Light grey border
        backgroundColor: "#ffffff", // White background
        // borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(123, 63, 191, 0.1)",
      }}
    >
      <img
        style={{
          width: "300px",
          height: "300px",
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
            fontSize: "2rem",
            fontWeight: "bold",
            marginBottom: "1rem",
            textShadow: "0 2px 4px rgba(123, 63, 191, 0.2)",
          }}
        >
          Zaid Hassan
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
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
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
