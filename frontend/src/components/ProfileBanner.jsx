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

import { useState, useRef, useEffect } from "react";

import profileIcon from "../assets/profileIcon.jpg";
import { useUser } from "../context/UserContext";

import { updateUserProfile, uploadProfilePicture } from "../services/users";

const ProfileBanner = () => {
  const { user, token, updateUser } = useUser();
  // const userStr = localStorage.getItem("user");
  // const user = JSON.parse(userStr);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const fileInputRef = useRef(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newBio, setNewBio] = useState(user.bio || "");

  useEffect(() => {
    setNewBio(user.bio || "");
  }, [user.bio]); // Run when bio changes

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image must be smaller than 5MB");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      const response = await uploadProfilePicture(user.id, file, token);

      if (updateUser) {
        updateUser(response.user);
      }

      if (response.token) {
        localStorage.setItem("token", response.token);
      }
    } catch (error) {
      console.error("Upload failed:", error);
      setUploadError(error.message || "Failed to upload image");
    } finally {
      setIsUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const getProfileImageSrc = () => {
    return user.profile_pic || profileIcon;
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  // const handleSaveClick = () => {
  //   setIsEditing(false);
  //   updateBio(newBio); // Call parent-provided function or local update
  // };

  // const handleCancelClick = () => {
  //   setIsEditing(false);
  //   setNewBio(user.bio); // Reset changes
  // };
  console.log(user);
  const handleSaveClick = async () => {
    if (!newBio || newBio.length > 200) {
      alert("Bio must be between 1 and 200 characters.");
      return;
    }

    try {
      const response = await updateUserProfile(user.id, { bio: newBio }, token);

      if (updateUser) {
        updateUser(response.user);
      }

      localStorage.setItem("token", response.token || token); // optional token refresh
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update bio:", error);
      alert(error.message || "Could not update bio.");
    }
  };
  const handleCancelClick = () => {
    setIsEditing(false);
    setNewBio(user.bio); // Reset the bio back to what's in the user context
  };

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
          <div style={{ position: "relative", display: "inline-block" }}>
            <img
              className="is-rounded custom-img-banner"
              style={{
                width: "250px",
                height: "250px",
                borderRadius: "50%",
                cursor: "pointer",
                opacity: isUploading ? 0.7 : 1,
                transition: "opacity 0.3s ease",
              }}
              src={getProfileImageSrc()}
              alt="Profile"
              onClick={handleImageClick}
              title="Click to change profile picture"
            />
            {/* Loading overlay */}
            {isUploading && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  color: "#6b7280",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                Uploading...
              </div>
            )}

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          {/* Error message */}
          {uploadError && (
            <p
              style={{
                color: "#e53e3e",
                fontSize: "12px",
                marginTop: "8px",
                textAlign: "center",
                maxWidth: "250px",
              }}
            >
              {uploadError}
            </p>
          )}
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
            {/* <div id="bio" className="box has-text-grey custom-bio">
              {user.bio}
            </div> */}
            <div
              className="box"
              id="bio"
              style={{
                backgroundColor: "white",
                minHeight: "100px",
                color: "#5c5c5cff",
              }}
            >
              {isEditing ? (
                <>
                  <textarea
                    className="textarea"
                    value={newBio}
                    onChange={(e) => setNewBio(e.target.value)}
                    rows="4"
                    style={{ color: "#848484ff", backgroundColor: "white" }}
                  ></textarea>

                  <div className="mt-2 buttons is-right">
                    <button
                      className="button is-success is-small"
                      onClick={handleSaveClick}
                    >
                      Save
                    </button>
                    <button
                      className="button is-light is-small"
                      onClick={handleCancelClick}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div
                    style={{
                      color: "#333333 !important",
                      textAlign: "left !important",
                      padding: "0 !important",
                      display: "block !important",
                      margin: "0 0 1rem 0",
                    }}
                  >
                    {user.bio || "No bio yet."}
                  </div>
                  <button
                    className="button is-small  mt-2 edit-bio-custom"
                    onClick={handleEditClick}
                  >
                    Edit Bio
                  </button>
                </>
              )}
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
