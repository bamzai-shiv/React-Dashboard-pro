import React from "react";

const historyData = [
  { name: "Apple", amount: 6940, time: "2:16 AM", gain: true },
  { name: "Tesla", amount: 2280.4, time: "8:59 PM", gain: false },
  { name: "Amazon", amount: 4670, time: "5:06 AM", gain: false },
  { name: "Spotify", amount: 274, time: "1:39 AM", gain: true },
  { name: "Sber", amount: 1100, time: "6:08 PM", gain: false },
  { name: "Facebook", amount: 3320, time: "11:00 AM", gain: true },
  { name: "Netflix", amount: 1220, time: "3:21 PM", gain: false },
  { name: "Google", amount: 7850, time: "9:30 AM", gain: true },
];

const containerStyle = {
  padding: "20px",
  backgroundColor: "rgba(24, 25, 27, 0.85)",
  borderRadius: "18px",
  color: "#ddd",
//   maxWidth: "480px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  boxShadow: "0 0 12px rgba(34, 138, 255, 0.3)",
  userSelect: "none",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "15px",
  fontWeight: "700",
  fontSize: "1.3rem",
  color: "#f1f1f1",
};

const balanceStyle = {
  fontWeight: "700",
  fontSize: "1.6rem",
  marginBottom: "20px",
  color: "#66f97f",
  letterSpacing: "1px",
};

const listStyle = {
  listStyle: "none",
  padding: 0,
  maxHeight: "350px",
  overflowY: "auto",
  fontSize: "1rem",
};

const listItemStyle = {
  display: "flex",
  alignItems: "center",
  marginBottom: "12px",
  gap: "14px",
  padding: "10px",
  borderRadius: "12px",
  backgroundColor: "rgba(40, 40, 50, 0.6)",
  boxShadow: "inset 1px 1px 3px rgba(0,0,0,0.4)",
};

const gainStyle = { color: "#5acc6a", fontWeight: "700", marginLeft: "auto" };
const lossStyle = { color: "#f46a6a", fontWeight: "700", marginLeft: "auto" };

const timeStyle = {
  color: "#9898a3",
  marginLeft: "18px",
  fontSize: "0.9rem",
  minWidth: "58px",
  textAlign: "right",
  fontFamily: "'Courier New', Courier, monospace",
};

export default function HistoryPage() {
  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div>History</div>
        <div>Last week</div>
      </div>
      <div style={balanceStyle}>$12,934.40</div>
      <ul style={listStyle}>
        {historyData.map(({ name, amount, time, gain }, idx) => (
          <li key={idx} style={listItemStyle}>
            <div
              className={`icon ${name.toLowerCase()}`}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                backgroundColor: "#222830",
                boxShadow: "0 0 12px #1E90FF",
              }}
              aria-label={`${name} icon`}
            />
            <div style={{ flexGrow: 1 }}>{name} Stocks</div>
            <div style={gain ? gainStyle : lossStyle}>
              {gain ? "+" : "-"} ${amount.toLocaleString()}
            </div>
            <div style={timeStyle}>{time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
