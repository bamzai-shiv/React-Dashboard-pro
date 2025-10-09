const historyData = [
  { name: "Apple", amount: 6940, time: "2:16 AM", gain: false },
  { name: "Tesla", amount: 2280.4, time: "8:59 PM", gain: false },
  { name: "Amazon", amount: 4670, time: "5:06 AM", gain: false },
  { name: "Spotify", amount: 274, time: "1:39 AM", gain: false },
  { name: "Sber", amount: 1100, time: "6:08 PM", gain: false },
];

export default function HistoryPanel() {
  return (
    <aside className="history-panel glass">
      <div className="history-header">
        <div>History</div>
        <div>Last week</div>
      </div>
      <div className="history-balance">$12 934.40</div>
      <ul className="history-list">
        {historyData.map(({ name, amount, time, gain }, idx) => (
          <li key={idx}>
            <span className={`icon ${name.toLowerCase()}`} />
            {name} Stocks
            <span className={gain ? "gain" : "loss"}>
              {gain ? "+" : "-"} ${amount.toLocaleString()}
            </span>
            <span className="time">{time}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
