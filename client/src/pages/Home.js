import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const [latitude,setLatitude] = useState("");
  const [longitude,setLongitude] = useState("");
  const [beforeDate,setBeforeDate] = useState("");
  const [afterDate,setAfterDate] = useState("");

  const handleAnalyze = () => {

    if(!latitude || !longitude || !beforeDate || !afterDate){
      alert("Please enter all values");
      return;
    }

    navigate("/analysis",{
      state:{
        latitude,
        longitude,
        beforeDate,
        afterDate
      }
    });

  };

  return (

    <div className="container">

      <h1>🌍 VCIS Vegetation Monitoring System</h1>

      <div className="form">

        <input
          placeholder="Latitude"
          value={latitude}
          onChange={(e)=>setLatitude(e.target.value)}
        />

        <input
          placeholder="Longitude"
          value={longitude}
          onChange={(e)=>setLongitude(e.target.value)}
        />

        <label>Before Date</label>

        <input
          type="date"
          value={beforeDate}
          onChange={(e)=>setBeforeDate(e.target.value)}
        />

        <label>After Date</label>

        <input
          type="date"
          value={afterDate}
          onChange={(e)=>setAfterDate(e.target.value)}
        />

        <button onClick={handleAnalyze}>
          🔍 Analyze Vegetation
        </button>

      </div>

    </div>

  );
}

export default Home;