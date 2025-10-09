import React from "react";

const newsItems = [
  { id: 1, title: "Stock market rallies this week", time: "2 hours ago" },
  { id: 2, title: "New regulations expected in 2026", time: "1 day ago" },
  { id: 3, title: "Top 5 trading strategies for newcomers", time: "3 days ago" },
  { id: 4, title: "Tesla hits new production record", time: "4 days ago" },
  { id: 5, title: "Amazon announces new cloud services", time: "5 days ago" },
];

const containerStyle = {
  padding: "20px",
  backgroundColor: "rgba(24, 25, 27, 0.85)",
  borderRadius: "18px",
  color: "#ddd",
//   maxWidth: "720px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  boxShadow: "0 0 16px rgba(33, 150, 243, 0.45)",
  userSelect: "none",
};

const headerStyle = {
  marginBottom: "25px",
  fontWeight: 700,
  fontSize: "1.8rem",
  color: "#e1e1e1",
};

const listStyle = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const listItemStyle = {
  padding: "14px 0",
  borderBottom: "1px solid #333",
  transition: "background-color 0.3s ease",
  cursor: "pointer",
};

const titleStyle = {
  fontSize: "1.3rem",
  fontWeight: 600,
  marginBottom: "8px",
  color: "#afdafb",
};

const timeStyle = {
  fontSize: "0.9rem",
  color: "#95a5b6",
  fontStyle: "italic",
};

export default function NewsPage() {
  return (
    <section style={containerStyle}>
      <h2 style={headerStyle}>Latest News</h2>
      <ul style={listStyle}>
        {newsItems.map(({ id, title, time }) => (
          <li
            key={id}
            style={listItemStyle}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(33, 150, 243, 0.15)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          >
            <div style={titleStyle}>{title}</div>
            <time style={timeStyle}>{time}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}
