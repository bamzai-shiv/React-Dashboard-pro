const analytics = [
  { month: "May", value: 8000 },
  { month: "Jun", value: 3000 },
  { month: "Jul", value: 6000 },
  { month: "Aug", value: 7000 },
  { month: "Sep", value: 11000 },
  { month: "Oct", value: 8000 },
  { month: "Nov", value: 5000 },
];

export default function AnalyticsBar() {
  return (
    <section className="analytics-panel glass">
      <div>
        <div>Analytics</div>
        <div className="sub">Optimize your investments</div>
      </div>
      <div className="bar-chart" aria-label="Monthly investment analytics">
        {analytics.map((item) => (
          <div
            key={item.month}
            className={`bar${item.value === 11000 ? " active" : ""}`}
            style={{ height: `${(item.value / 12000) * 100}%` }}
            title={`${item.month}: $${item.value / 1000}k`}
          >
            ${item.value / 1000}k
          </div>
        ))}
      </div>
      <div className="analytics-total">$48 210.34</div>
    </section>
  );
}
