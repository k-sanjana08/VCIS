import React from "react";
import { useLocation } from "react-router-dom";
import {
  generateSatelliteData,
  calculateNDVI,
  calculateEVI,
  calculateNDWI
} from "../utils/vegetationCalculations";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

function Analysis() {

  const location = useLocation();

  if (!location.state) {
    return (
      <div style={{textAlign:"center", marginTop:"100px"}}>
        <h2>No Data Received ❌</h2>
        <p>Please go back and enter coordinates.</p>
      </div>
    );
  }

  const { latitude, longitude, beforeDate, afterDate } = location.state;

  // Generate satellite band values
  const beforeBands = generateSatelliteData();
  const afterBands = generateSatelliteData();

  // NDVI
  const beforeNDVI = parseFloat(calculateNDVI(beforeBands.nir, beforeBands.red));
  const afterNDVI = parseFloat(calculateNDVI(afterBands.nir, afterBands.red));

  // EVI
  const beforeEVI = parseFloat(calculateEVI(beforeBands.nir, beforeBands.red, beforeBands.blue));
  const afterEVI = parseFloat(calculateEVI(afterBands.nir, afterBands.red, afterBands.blue));

  // NDWI
  const beforeNDWI = parseFloat(calculateNDWI(beforeBands.green, beforeBands.nir));
  const afterNDWI = parseFloat(calculateNDWI(afterBands.green, afterBands.nir));

  const change = (afterNDVI - beforeNDVI).toFixed(3);
  const percentChange = (((afterNDVI - beforeNDVI) / beforeNDVI) * 100).toFixed(2);

  let status = "";
  if (change > 0) status = "Vegetation Growth 🌳";
  else if (change < 0) status = "Vegetation Loss ⚠";
  else status = "No Significant Change";

  const chartData = [
    { name: "Before", NDVI: beforeNDVI, EVI: beforeEVI, NDWI: beforeNDWI },
    { name: "After", NDVI: afterNDVI, EVI: afterEVI, NDWI: afterNDWI }
  ];

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>

      <h1>🌍 Vegetation Analysis Report</h1>

      <h3>📍 Location: {latitude} , {longitude}</h3>

      <p>Before Date: {beforeDate}</p>
      <p>After Date: {afterDate}</p>

      <hr/>

      <h2>Vegetation Metrics</h2>

      <p>NDVI Before: {beforeNDVI}</p>
      <p>NDVI After: {afterNDVI}</p>

      <p>EVI Before: {beforeEVI}</p>
      <p>EVI After: {afterEVI}</p>

      <p>NDWI Before: {beforeNDWI}</p>
      <p>NDWI After: {afterNDWI}</p>

      <hr/>

      <h3>NDVI Change: {change}</h3>
      <h3>Percentage Change: {percentChange}%</h3>

      <h2>{status}</h2>

      <h2 style={{ marginTop: "40px" }}>📊 Vegetation Comparison Graph</h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <LineChart width={700} height={400} data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="NDVI" stroke="#00c853" />
          <Line type="monotone" dataKey="EVI" stroke="#2962ff" />
          <Line type="monotone" dataKey="NDWI" stroke="#00b0ff" />
        </LineChart>
      </div>

    </div>
  );
}

export default Analysis;