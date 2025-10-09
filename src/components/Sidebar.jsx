import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { name: "Quotes", path: "/quotes", icon: "" },
  { name: "Chart", path: "/chart", icon: "" },
  { name: "Trading", path: "/trading", icon: "" },
  { name: "History", path: "/history", icon: "" },
  { name: "Premium", path: "/premium", icon: "" },
  { name: "News", path: "/news", icon: "", badge: 6 },
];

const sidebarStyle = {
  backgroundColor: "rgba(34, 36, 40, 0.9)",
  width: "260px",
  padding: "24px 18px",
  display: "flex",
  flexDirection: "column",
  borderRadius: "20px",
  boxShadow: "0 10px 40px rgba(15, 15, 38, 0.4)",
  color: "#dee2ff",
  userSelect: "none",
};

const profileBtnStyle = {
  backgroundColor: "#222430",
  color: "#e5e5ee",
  padding: "12px",
  marginBottom: "24px",
  borderRadius: "16px",
  fontWeight: "600",
  border: "none",
  cursor: "pointer",
  textAlign: "center",
  fontSize: "1.1rem",
};

const navListStyle = {
  listStyle: "none",
  padding: 0,
  margin: 0,
  flexGrow: 1,
};

const navItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "12px 18px",
  marginBottom: "12px",
  borderRadius: "16px",
  fontSize: "1.1rem",
  fontWeight: "600",
  color: "#7a7c91",
  textDecoration: "none",
  transition: "background-color 0.3s, color 0.3s",
};

const activeNavItemStyle = {
  backgroundColor: "#226cf6",
  color: "white",
  boxShadow: "0 10px 20px rgba(34, 108, 246, 0.4)",
};

const badgeStyle = {
  backgroundColor: "#1f7eec",
  color: "white",
  borderRadius: "12px",
  fontSize: "0.7rem",
  fontWeight: "700",
  padding: "2px 8px",
  marginLeft: "auto",
  animation: "pulse 1.8s infinite",
};

const updateCardStyle = {
  backgroundColor: "rgba(32, 33, 41, 0.7)",
  marginTop: "20px",
  padding: "15px",
  borderRadius: "18px",
  boxShadow: "0 6px 20px rgba(19, 22, 38, 0.6)",
};

const updateButtonsRow = {
  display: "flex",
  gap: "12px",
  marginTop: "12px",
};

const primaryBtn = {
  backgroundColor: "#226cf6",
  color: "white",
  border: "none",
  borderRadius: "18px",
  padding: "10px 24px",
  fontWeight: "700",
  cursor: "pointer",
};

const secondaryBtn = {
  backgroundColor: "#222428",
  color: "white",
  border: "none",
  borderRadius: "18px",
  padding: "10px 20px",
  fontWeight: "600",
  cursor: "pointer",
};

const logoutBtnStyle = {
  marginTop: "auto",
  padding: "12px",
  borderRadius: "18px",
  backgroundColor: "#191a1c",
  color: "#c9c9d7",
  border: "none",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 3px 9px rgba(44,44,55,0.09)",
};

export default function Sidebar() {
  return (
    <aside style={sidebarStyle}>
      <div style={{ fontSize: "1.25rem", fontWeight: "700", marginBottom: "32px" }}>
        RETRADE<sup>©</sup>
      </div>
      <button style={profileBtnStyle}>Jacob</button>
      <nav>
        <ul style={navListStyle}>
          {navItems.map(({ name, path, icon, badge }) => (
            <li key={name}>
              <NavLink
                to={path}
                style={({ isActive }) => ({
                  ...navItemStyle,
                  ...(isActive ? activeNavItemStyle : {}),
                })}
                title={name}
                aria-current={({ isActive }) => (isActive ? "page" : undefined)}
              >
                <span aria-hidden="true" style={{ fontSize: "1.3rem" }}>
                  {icon}
                </span>
                <span>{name}</span>
                {badge && <span style={badgeStyle}>{badge}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div style={updateCardStyle}>
        <div>
          Try to New Update
          <br />
          Version 13.9
        </div>
        <div style={updateButtonsRow}>
          <button style={primaryBtn}>Update</button>
          <button style={secondaryBtn}>More</button>
        </div>
      </div>
      <button style={logoutBtnStyle}>Log out</button>
    </aside>
  );
}
