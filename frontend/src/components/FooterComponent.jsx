const Footer = () => {
  return (
    <footer
      className="footer"
      style={{
        background: "linear-gradient(to right, #d4d4d4ff, #7b7b7bff)", // soft silver to white gradient
        borderTop: "1px solid #ccc", // silver border
        padding: "2rem 1.5rem",
        fontSize: "0.9rem",
        color: "#5e5e5e", // medium grey text
        boxShadow: "0 -2px 5px rgba(43, 2, 74, 0.5)", // slight purple shadow
      }}
    >
      <div className="content has-text-centered">
        <p style={{ marginBottom: "0.5rem", fontWeight: "500" }}>
          <span style={{ color: "#8b45c1" }}>Acebook</span> &copy;{" "}
          {new Date().getFullYear()}. All rights reserved.
        </p>
        <p style={{ fontSize: "0.85rem", color: "white" }}>
          Made by:{" "}
          <span style={{ color: "#8b45c1", fontWeight: "500" }}>Jennifer</span>{" "}
          ,<span style={{ color: "#8b45c1", fontWeight: "500" }}>Ken</span> ,
          <span style={{ color: "#8b45c1", fontWeight: "500" }}>Natasha</span> ,
          <span style={{ color: "#8b45c1", fontWeight: "500" }}>Zaid</span>,
          <span style={{ color: "#8b45c1", fontWeight: "500" }}>Sarah</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
