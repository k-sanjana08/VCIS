import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

function VegetationChart({ data }) {
  return (
    <LineChart width={800} height={400} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="NDVI" stroke="#00c853" />
      <Line type="monotone" dataKey="EVI" stroke="#2962ff" />
      <Line type="monotone" dataKey="SAVI" stroke="#ff6d00" />
    </LineChart>
  );
}

export default VegetationChart;