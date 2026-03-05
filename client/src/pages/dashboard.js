import React, { useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const [form, setForm] = useState({
    latitude: "",
    longitude: "",
    date: ""
  });

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const analyze = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:5000/analyze", form);
      setData(res.data);
    } catch (err) {
      alert("Analysis Failed");
    }
    setLoading(false);
  };

  const getHealthStatus = (ndvi) => {
    if (ndvi > 0.6) return "Excellent Vegetation 🌿";
    if (ndvi > 0.3) return "Moderate Vegetation 🌾";
    return "Low Vegetation 🌵";
  };

  const chartData = data
    ? [
        { name: "NDVI", value: data.NDVI },
        { name: "EVI", value: data.EVI },
        { name: "NDWI", value: data.NDWI }
      ]
    : [];

  return (
    <div className="page">

      <header>
        <h1>Vegetation Change Intelligence System</h1>
        <p>AI-Powered Satellite Environmental Analytics Platform</p>
      </header>

      <div className="input-section">
        <input
          name="latitude"
          placeholder="Latitude"
          onChange={handleChange}
        />
        <input
          name="longitude"
          placeholder="Longitude"
          onChange={handleChange}
        />
        <input
          type="date"
          name="date"
          onChange={handleChange}
        />
        <button onClick={analyze}>Analyze Region</button>
      </div>

      {loading && <div className="loader">Processing Satellite Data...</div>}

      {data && (
        <>
          <div className="cards">
            <div className="card">
              <h3>NDVI</h3>
              <h2>{data.NDVI.toFixed(3)}</h2>
            </div>
            <div className="card">
              <h3>EVI</h3>
              <h2>{data.EVI.toFixed(3)}</h2>
            </div>
            <div className="card">
              <h3>NDWI</h3>
              <h2>{data.NDWI.toFixed(3)}</h2>
            </div>
          </div>

          <div className="status">
            {getHealthStatus(data.NDVI)}
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

    </div>
  );
}

export default Dashboard;