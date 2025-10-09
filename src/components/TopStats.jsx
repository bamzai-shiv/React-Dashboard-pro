export default function TopStats() {
  return (
    <section className="topstats glass">
      <div>
        <div>Portfolio assessment</div>
        <div className="stats-value">$23 907.34</div>
      </div>
      <div>
        <div>Profit <span className="stats-profit-rate">+3.10%</span></div>
        <div className="stats-profit">+ $763.50</div>
      </div>
      <div>
        <div>Available</div>
        <div className="stats-value">11 457.11</div>
      </div>
      <button className="primary new-order-btn" aria-label="Create new order">New order</button>
    </section>
  );
}
