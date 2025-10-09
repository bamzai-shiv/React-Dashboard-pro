import React from "react";

const quotes = [
  { symbol: "AAPL", price: 150.23, change: "+1.20%" },
  { symbol: "TSLA", price: 720.54, change: "-0.85%" },
  { symbol: "AMZN", price: 3400.76, change: "+0.45%" },
  { symbol: "GOOGL", price: 2800.89, change: "+1.05%" },
  { symbol: "MSFT", price: 299.01, change: "-0.40%" },
  { symbol: "NFLX", price: 584.25, change: "+2.15%" },
  { symbol: "META", price: 356.42, change: "-1.10%" },
];

const tableStyle = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: "0 12px",
  marginTop: "20px",
  fontSize: "1rem",
  color: "#e0e0e0",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const thTdStyle = {
  padding: "14px 20px",
  textAlign: "left",
  background: "rgba(35,37,41,0.8)",
  fontWeight: "600",
  borderRadius: "8px",
};

const positiveStyle = {
  color: "#67e667",
  fontWeight: "700",
  fontFamily: "monospace",
};

const negativeStyle = {
  color: "#f74646",
  fontWeight: "700",
  fontFamily: "monospace",
};

export default function QuotesPage() {
  return (
    <section>
      <h2 style={{ color: "#eee", fontWeight: "700", fontSize: "1.7rem" }}>
        Quotes
      </h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thTdStyle}>Symbol</th>
            <th style={thTdStyle}>Price</th>
            <th style={thTdStyle}>Change</th>
          </tr>
        </thead>
        <tbody>
          {quotes.map(({ symbol, price, change }) => (
            <tr key={symbol}>
              <td style={{ ...thTdStyle, borderRadius: "8px 0 0 8px" }}>
                {symbol}
              </td>
              <td>{price.toFixed(2)}</td>
              <td
                style={{
                  ...(change.startsWith("+") ? positiveStyle : negativeStyle),
                  borderRadius: "0 8px 8px 0",
                  padding: "14px 20px",
                  background: "rgba(35,37,41,0.8)",
                  textAlign: "center",
                }}
              >
                {change}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
