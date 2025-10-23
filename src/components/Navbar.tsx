import { NavLink, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <nav
      style={{
        backgroundColor: "#282c34",
        color: "white",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div
        style={{ cursor: "pointer", fontWeight: "bold", fontSize: "20px" }}
        onClick={() => navigate("/")}
      >
        📰 Blog Manager
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "yellow" : "white",
            textDecoration: "none",
          })}
        >
          Trang chủ
        </NavLink>

        <NavLink
          to="/create"
          style={({ isActive }) => ({
            color: isActive ? "yellow" : "white",
            textDecoration: "none",
          })}
        >
          ✍️ Viết bài
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
