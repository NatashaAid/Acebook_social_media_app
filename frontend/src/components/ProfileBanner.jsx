// import profileIcon from "../assets/profileIcon.jpg";

// const ProfileBanner = () => {
//   const userStr = localStorage.getItem("user");
//   const user = JSON.parse(userStr);

//   return (
//     <div
//       className="custom-border-bottom"
//       style={{
//         display: "flex",
//         alignItems: "center",
//         marginTop: "4rem",
//         padding: "2rem",
//         backgroundColor: "#ffffff", // White background
//         marginBottom: "10rem",
//         // boxShadow:
//         //   "0 -4px 6px rgba(123, 63, 191, 0.1), 0 4px 6px rgba(123, 63, 191, 0.1)",
//       }}
//     >
//       <img
//         style={{
//           width: "250px",
//           height: "250px",
//           borderRadius: "50%",
//           border: "4px solid #6b72802e",
//           marginRight: "2rem",
//           boxShadow: "0 8px 16px rgba(0, 0, 0, 0.15)",
//         }}
//         src={profileIcon}
//         alt="Profile"
//       />
//       <div
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           textAlign: "left",
//           flex: 1,
//         }}
//       >
//         <h2
//           style={{
//             color: "#6b7280", // Grey text
//             marginLeft: "1rem",
//             fontSize: "1.9rem",
//             fontWeight: "bold",
//             marginBottom: "1rem",
//             textShadow: "0 2px 4px rgba(123, 63, 191, 0.2)",
//           }}
//         >
//           {user.first_name} {user.last_name}
//         </h2>
//         <h3
//           style={{
//             color: "#6b7280", // Grey text
//             fontSize: "1.125rem",
//             fontWeight: "400",
//             lineHeight: "1.6",
//             maxWidth: "100%",
//             padding: "1.5rem",
//             borderRadius: "8px",
//             boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.05)", // Inner shadow
//           }}
//         >
//           {user.bio}
//         </h3>
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-evenly",
//             marginTop: "3rem",
//           }}
//         >
//           <button className="custom-button">View Photos</button>
//           <button className="custom-button">Edit Profile</button>
//           <button className="custom-button">Activity Log</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileBanner;

import profileIcon from "../assets/profileIcon.jpg";
import { useUser } from "../context/UserContext";

const ProfileBanner = () => {
  const { user } = useUser();
  // const userStr = localStorage.getItem("user");
  // const user = JSON.parse(userStr);

  console.log(user);

  return (
    <div
      className="custom-border-bottom has-background-white box"
      style={{
        marginTop: "4rem",
        marginBottom: "10rem",
        padding: "2rem",
      }}
    >
      <div className="columns is-vcentered">
        {/* Profile Image Column */}
        <div className="column is-narrow">
          <img
            className="is-rounded"
            style={{
              width: "250px",
              height: "250px",
              border: "4px solid #6b72802e",
              boxShadow: "0 8px 16px rgba(0, 0, 0, 0.15)",
              borderRadius: "50%",
            }}
            src={profileIcon}
            alt="Profile"
          />
        </div>

        {/* Profile Info Column */}
        <div className="column">
          <div className="content has-text-left mr-5">
            {/* Name */}
            <h2
              className="title is-4 has-text-grey custom-profile-h2"
              style={{
                marginLeft: "1rem",
                fontWeight: "bold",
                marginBottom: "1rem",
                textShadow: "0 2px 4px rgba(123, 63, 191, 0.2)",
              }}
            >
              {user.first_name} {user.last_name}
            </h2>

            {/* Bio */}
            <div id="bio" className="box has-text-grey custom-bio">
              {user.bio}
            </div>

            {/* Buttons */}
            <div
              className="custom-buttons-profile"
              style={{ marginTop: "3rem" }}
            >
              <button className="ml-4">View Photos</button>
              <button className="ml-4">Edit Profile</button>
              <button className="ml-4">Activity Log</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileBanner;
