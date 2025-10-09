import React from "react";

const tradingItems = [
  { id: 1, stock: "AAPL", quantity: 50, price: 150.23, status: "Open" },
  { id: 2, stock: "TSLA", quantity: 10, price: 720.54, status: "Closed" },
  { id: 3, stock: "AMZN", quantity: 5, price: 3400.76, status: "Open" },
  { id: 4, stock: "GOOGL", quantity: 12, price: 2800.89, status: "Open" },
  { id: 5, stock: "MSFT", quantity: 20, price: 299.01, status: "Closed" },
  { id: 6, stock: "NFLX", quantity: 25, price: 584.25, status: "Open" },
];

const tableStyle = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: "0 14px",
  marginTop: "20px",
  fontSize: "1rem",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  color: "#ddd",
};

const thTdStyle = {
  borderRadius: "10px",
  padding: "14px 20px",
  textAlign: "left",
  background: "rgba(35, 37, 41, 0.8)",
  fontWeight: 600,
};

const statusColors = {
  Open: "#5acc6a",
  Closed: "#f46a6a",
};

export default function TradingPage() {
  return (
    <section style={{ padding: "24px" }}>
      <h2 style={{ color: "#eee", fontWeight: "700", fontSize: "1.7rem" }}>
        Trading Dashboard
      </h2>
      <table style={tableStyle} aria-label="Trading orders table">
        <thead>
          <tr>
            <th style={thTdStyle}>Stock</th>
            <th style={thTdStyle}>Quantity</th>
            <th style={thTdStyle}>Price</th>
            <th style={thTdStyle}>Status</th>
          </tr>
        </thead>
        <tbody>
          {tradingItems.map(({ id, stock, quantity, price, status }) => (
            <tr key={id}>
              <td style={{ ...thTdStyle, borderRadius: "10px 0 0 10px" }}>
                {stock}
              </td>
              <td style={thTdStyle}>{quantity}</td>
              <td style={thTdStyle}>${price.toFixed(2)}</td>
              <td
                style={{
                  ...thTdStyle,
                  borderRadius: "0 10px 10px 0",
                  color: statusColors[status],
                  fontWeight: "700",
                  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                }}
              >
                {status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
