import React, { useState, useEffect } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import inputData from "../../../public/input_data_new.json";

const PredictionPage2 = () => {
  const [selectedGrid, setSelectedGrid] = useState(null);
  const [suitabilityScore, setSuitabilityScore] = useState(null);

  // Function to handle grid click
  const handleGridClick = (grid) => {
    setSelectedGrid(grid);
    setSuitabilityScore(null);
  };

  // Function to send data to backend for prediction
  const handlePredict = async () => {
    if (!selectedGrid) {
      alert("Please select a grid first.");
      return;
    }

    // Prepare the request data
    const requestData = {
      grid_id: selectedGrid.grid_id,
      District: selectedGrid.District,
      soil_unit: selectedGrid.soil_unit,
      new_road_dist: selectedGrid.new_road_dist,
      new_railway_dist: selectedGrid.new_railway_dist,
      new_waterbody_dist: selectedGrid.new_waterbody_dist,
      new_health_centre_dist: selectedGrid.new_health_centre_dist,
      new_police_station_dist: selectedGrid.new_police_station_dist,
      population_density: selectedGrid.population_density,
      erosion_Moderate: selectedGrid.erosion_Moderate ? 1 : 0,
      erosion_Severe: selectedGrid.erosion_Severe ? 1 : 0,
      erosion_Slight: selectedGrid.erosion_Slight ? 1 : 0,
    };

    console.log("Sending data to model:", requestData); // Debugging

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
      });

      const result = await response.json();
      console.log("Received Prediction:", result); // Debugging

      // if (result.suitability_score !== undefined) {
      //   setSuitabilityScore(result.suitability_score);
      // } else {
      //   console.error("Prediction error:", result.error);
      // }

      // if (response.ok) {
      //   alert(`Suitability Score: ${result.suitability_score}`);
      // } else {
      //   alert(`Error: ${result.error}`);
      // }

      if (response.ok) {
        setSuitabilityScore(result.suitability_score);
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error("Error fetching prediction:", error);
      alert("Failed to get suitability score.");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">
        Construction Suitability Prediction
      </h1>

      {/* Map Section */}
      <MapContainer center={[26.2, 92.9]} zoom={7} className="h-96 w-full mb-4">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {inputData.map((grid, index) => {
          console.log("Loading Grid:", grid.grid_id, grid.geometry); // debugging
          return (
            <GeoJSON
              key={index}
              data={grid.geometry}
              style={{
                color: selectedGrid?.grid_id === grid.grid_id ? "red" : "blue",
              }}
              eventHandlers={{
                click: () => handleGridClick(grid),
              }}
            />
          );
        })}
      </MapContainer>

      {/* Selected Grid Information */}
      {selectedGrid && (
        <div className="p-4 border rounded-lg bg-gray-100">
          <h2 className="text-lg font-semibold mb-2">Selected Grid Details</h2>
          <p>
            <strong>Grid ID:</strong> {selectedGrid.grid_id}
          </p>
          <p>
            <strong>Soil Unit:</strong> {selectedGrid.soil_unit}
          </p>
          <p>
            <strong>New Road Distance:</strong> {selectedGrid.new_road_dist}
          </p>
          <p>
            <strong>New Railway Distance:</strong>{" "}
            {selectedGrid.new_railway_dist}
          </p>
          <p>
            <strong>New Waterbody Distance:</strong>{" "}
            {selectedGrid.new_waterbody_dist}
          </p>
          <p>
            <strong>New Health Centre Distance:</strong>{" "}
            {selectedGrid.new_health_centre_dist}
          </p>
          <p>
            <strong>New Police Station Distance:</strong>{" "}
            {selectedGrid.new_police_station_dist}
          </p>
          <p>
            <strong>Population Density:</strong>{" "}
            {selectedGrid.population_density}
          </p>
          <p>
            <strong>Erosion Moderate (10-20):</strong>{" "}
            {selectedGrid.erosion_Moderate}
          </p>
          <p>
            <strong>Erosion Severe (greater than 20):</strong>{" "}
            {selectedGrid.erosion_Severe}
          </p>
          <p>
            <strong>Erosion Slight (less than 5):</strong>{" "}
            {selectedGrid.erosion_Slight}
          </p>
        </div>
      )}

      {/* Predict Button */}
      <button
        onClick={handlePredict}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Predict Suitability
      </button>

      {/* Display Suitability Score */}
      {/* {suitabilityScore !== null && (
        <p className="mt-4 text-lg font-semibold">
          Suitability Score: {suitabilityScore}%
        </p>
      )} */}

      {suitabilityScore !== null && (
        <div className="mt-4 p-4 bg-green-100 border border-green-500 text-green-700 rounded">
          <h2 className="text-lg font-bold">Suitability Score:</h2>
          <p>{suitabilityScore}</p>
        </div>
      )}
    </div>
  );
};

export default PredictionPage2;
