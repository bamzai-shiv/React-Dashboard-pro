import React, { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  TimeScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import { CandlestickController, CandlestickElement } from "chartjs-chart-financial";
import "chartjs-adapter-date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  TimeScale,
  Tooltip,
  Legend,
  CandlestickController,
  CandlestickElement
);

const timeframes = {
  W: [
    { x: new Date("2023-12-14"), o: 460, h: 560, l: 440, c: 530 },
    { x: new Date("2023-12-15"), o: 530, h: 570, l: 500, c: 540 },
    { x: new Date("2023-12-16"), o: 540, h: 600, l: 530, c: 570 },
  ],
  "1M": [
    { x: new Date("2023-12-14"), o: 460, h: 560, l: 440, c: 530 },
    { x: new Date("2023-12-15"), o: 530, h: 570, l: 500, c: 540 },
    { x: new Date("2023-12-16"), o: 540, h: 600, l: 530, c: 570 },
    { x: new Date("2023-12-17"), o: 570, h: 590, l: 530, c: 580 },
    { x: new Date("2023-12-18"), o: 580, h: 600, l: 540, c: 560 },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      enabled: true,
      callbacks: {
        label: (context) => {
          const { o, h, l, c } = context.raw;
          return `O: ${o}  H: ${h}  L: ${l}  C: ${c}`;
        },
      },
    },
  },
  scales: {
    x: { type: "time", time: { unit: "day", tooltipFormat: "MMM dd" } },
    y: { beginAtZero: false },
  },
};

export default function ChartPanel() {
  const [tf, setTF] = React.useState("W");
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [tf]);

  const data = {
    datasets: [
      {
        label: "Stock Price",
        data: timeframes[tf],
        color: {
          up: "#45eb85",
          down: "#ed5565",
          unchanged: "#44aaff",
        },
      },
    ],
  };

  return (
    <section className="chart-panel glass">
      <div className="chart-controls" role="tablist">
        {Object.keys(timeframes).map((t) => (
          <button
            key={t}
            className={tf === t ? "active" : ""}
            onClick={() => setTF(t)}
            aria-label={`Show ${t} timeframe`}
            role="tab"
            aria-selected={tf === t}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="chart-area" style={{ height: "320px" }}>
        {loading ? (
          <div className="loading-skeleton" />
        ) : (
          <Chart type="candlestick" data={data} options={options} />
        )}
      </div>
      <div className="chart-dates">{tf === "W" ? "Dec 14 - Dec 16" : "Dec 14 - Dec 18"}</div>
    </section>
  );
}
