import React, { useState } from "react";
import { MapContainer, TileLayer, GeoJSON, LayersControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import inputData from "../../../src/districts_jsons_2/GOALPARA.json";

const { BaseLayer } = LayersControl;

const Goalpara = () => {
  const [selectedGrid, setSelectedGrid] = useState(null);
  const [suitabilityScore, setSuitabilityScore] = useState(null);
  const [topNearbyGrids, setTopNearbyGrids] = useState([]);
  const [activeTab, setActiveTab] = useState("type");
  const [isPredicting, setIsPredicting] = useState(false);

  const districtName = "Goalpara";

  // Helper function to format distance in kilometers
  const formatDistance = (meters) => {
    if (meters === undefined || meters === null || isNaN(meters)) return "N/A";
    const km = meters / 1000; // Convert meters to kilometers
    if (km >= 1) return km.toFixed(2) + " km"; // 2 decimals for ≥1 km
    if (km === 0) return "0.00 km"; // Explicit zero
    return km.toFixed(3) + " km"; // 3 decimals for small distances
  };

  const classifySuitability = (score) => {
    if (score >= 75) return { label: "High Suitability", color: "#01BFFF" };
    else if (score >= 55) return { label: "Medium Suitability", color: "#FFE600" };
    else return { label: "Low Suitability", color: "#FF4C4C" };
  };

  const getCentroid = (coordinates) => {
    const poly = coordinates[0];
    const [sumX, sumY] = poly.reduce(
      ([xSum, ySum], [x, y]) => [xSum + x, ySum + y],
      [0, 0]
    );
    return [sumY / poly.length, sumX / poly.length]; // Swapped for correct lat/lng
  };

  const handleGridClick = (grid) => {
    setSelectedGrid(grid);
    setSuitabilityScore(null);
    setTopNearbyGrids([]);
  };

  const handlePredict = async () => {
    if (!selectedGrid) {
      alert("Please select a grid first.");
      return;
    }

    setIsPredicting(true);

    const requestData = {
      grid_id: selectedGrid.grid_id,
      district: selectedGrid.district,
      soil_unit: selectedGrid.soil_unit,
      road_dist: selectedGrid.road_dist,
      railway_station_dist: selectedGrid.railway_station_dist,
      waterbody_dist: selectedGrid.waterbody_dist,
      health_centre_dist: selectedGrid.health_centre_dist,
      police_station_dist: selectedGrid.police_station_dist,
      population_density: selectedGrid.population_density,
      soil_type_score: selectedGrid.soil_type_score,
      soil_erosion_score: selectedGrid.soil_erosion_score,
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
      });

      const result = await response.json();

      if (response.ok) {
        setSuitabilityScore(result.suitability_score);
        const [cx, cy] = getCentroid(selectedGrid.geometry.coordinates);
        const nearbyGrids = inputData.filter((grid) => {
          if (grid.grid_id === selectedGrid.grid_id) return false;
          const [gx, gy] = getCentroid(grid.geometry.coordinates);
          const distance = Math.sqrt(Math.pow(gx - cx, 2) + Math.pow(gy - cy, 2));
          return distance <= 0.06; // Adjusted threshold
        });

        const batchInputs = nearbyGrids.map((grid) => ({
          grid_id: grid.grid_id,
          district: grid.district,
          soil_unit: grid.soil_unit,
          road_dist: grid.road_dist,
          railway_station_dist: grid.railway_station_dist,
          waterbody_dist: grid.waterbody_dist,
          health_centre_dist: grid.health_centre_dist,
          police_station_dist: grid.police_station_dist,
          population_density: grid.population_density,
          soil_type_score: grid.soil_type_score,
          soil_erosion_score: grid.soil_erosion_score,
        }));

        const batchResponse = await fetch("http://127.0.0.1:5000/predict/batch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(batchInputs),
        });

        const batchResult = await batchResponse.json();
        setTopNearbyGrids(batchResult.sort((a, b) => b.score - a.score).slice(0, 5));
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error("Error fetching prediction:", error);
      alert("Failed to get suitability score.");
    } finally {
      setIsPredicting(false);
    }
  };

  const soilTypeLegend = [
    { pattern: "waterbody / marshy land", score: 0.1 },
    { pattern: "silty / silti", score: 0.4 },
    { pattern: "aeric fluvaquents / typic udifluvents / fluvaquents / udifluvents", score: 0.3 },
    { pattern: "fine loamy / coarse loamy", score: 0.9 },
    { pattern: "sandy", score: 0.6 },
    { pattern: "clayey", score: 0.4 },
    { pattern: "silty", score: 0.5 },
    { pattern: "coarse silty / fine silty", score: 0.8 },
    { pattern: "typic haplaquepts / haplaquepts / aquic", score: 0.5 },
    { pattern: "dystrochrepts", score: 0.7 },
    { pattern: "hapludalf / paleudalfs / kandihumults", score: 0.8 },
    { pattern: "udipsamments / typic udipsamments", score: 0.7 },
    { pattern: "skelatal", score: 0.6 },
    { pattern: "unknown or other", score: 0.5 },
  ];

  const soilErosionLegend = [
    { pattern: "slight (<5)", score: 0.3 },
    { pattern: "moderate (10–20)", score: 0.6 },
    { pattern: "severe (>20)", score: 0.9 },
    { pattern: "unknown or other", score: 0.6 },
  ];

  const renderTable = (data, title) => (
    <div>
      <h2 className="text-lg sm:text-xl font-semibold text-gray-100 mb-4 border-b border-teal-500 pb-2">
        {title}
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm sm:text-base text-gray-100">
          <thead>
            <tr className="text-left border-b border-teal-500">
              <th className="pb-2 font-semibold">Pattern</th>
              <th className="pb-2 font-semibold">Score</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr
                key={idx}
                className="border-b border-teal-500/50 hover:bg-teal-500/10 transition-colors"
              >
                <td className="py-2">{item.pattern}</td>
                <td className="py-2">{item.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-gray-900 min-h-screen text-gray-100">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-100 pt-8 sm:pt-12">
          Construction Suitability Prediction
        </h1>
        <h2 className="text-xl sm:text-2xl text-teal-400 mt-2">
          {districtName} District
        </h2>
      </div>

      {/* Map */}
      <div className="relative mb-6 rounded-lg shadow-lg overflow-hidden">
        <MapContainer
          center={[26.15, 90.6]}
          zoom={9}
          className="h-[50vh] sm:h-[60vh] md:h-[70vh] w-full z-0"
          scrollWheelZoom={true}
        >
          <LayersControl position="topright">
            <BaseLayer checked name="OpenStreetMap">
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
            </BaseLayer>
            <BaseLayer name="Satellite">
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                attribution='Tiles © Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
              />
            </BaseLayer>
            <BaseLayer name="Terrain">
              <TileLayer
                url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
                attribution='Map data: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: © <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
              />
            </BaseLayer>
          </LayersControl>
          {inputData.map((grid, index) => {
            const isSelected = selectedGrid?.grid_id === grid.grid_id;
            const isTopNearby = Array.isArray(topNearbyGrids) && 
              topNearbyGrids.some((g) => g.grid_id === grid.grid_id);

            let color = "#10B981"; // Default green
            if (isSelected) {
              color = "#BA00D6"; // Purple for selected
            } else if (isTopNearby) {
              const matched = topNearbyGrids.find((g) => g.grid_id === grid.grid_id);
              const score = matched?.score || 0;
              color = classifySuitability(score).color;
            }

            return (
              <GeoJSON
                key={index}
                data={grid.geometry}
                style={{
                  color,
                  weight: isSelected || isTopNearby ? 2 : 1,
                  fillOpacity: isSelected || isTopNearby ? 0.4 : 0.2,
                  fillColor: color,
                }}
                eventHandlers={{
                  click: () => handleGridClick(grid),
                }}
              />
            );
          })}
        </MapContainer>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {selectedGrid && (
            <div className="space-y-4">
              <div className="p-6 bg-gray-800 rounded-lg shadow-lg hover:bg-gray-700/50 transition-colors">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-100 mb-4">
                  Selected Grid Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
                  <p><strong>Grid ID:</strong> {selectedGrid.grid_id}</p>
                  <p><strong>Soil Unit:</strong> {selectedGrid.soil_unit}</p>
                  <p><strong>Road Distance:</strong> {formatDistance(selectedGrid.road_dist)}</p>
                  <p><strong>Railway Station:</strong> {formatDistance(selectedGrid.railway_station_dist)}</p>
                  <p><strong>Waterbody:</strong> {formatDistance(selectedGrid.waterbody_dist)}</p>
                  <p><strong>Health Centre:</strong> {formatDistance(selectedGrid.health_centre_dist)}</p>
                  <p><strong>Police Station:</strong> {formatDistance(selectedGrid.police_station_dist)}</p>
                  <p><strong>Population Density:</strong> {selectedGrid.population_density}</p>
                  <p><strong>Soil Type Score:</strong> {selectedGrid.soil_type_score}</p>
                  <p><strong>Soil Erosion Score:</strong> {selectedGrid.soil_erosion_score}</p>
                </div>
              </div>
              <button
                onClick={handlePredict}
                disabled={isPredicting}
                className={`px-6 py-3 rounded-lg transition-colors shadow-md w-full sm:w-48 flex items-center justify-center ${
                  isPredicting 
                    ? 'bg-teal-600/50 cursor-not-allowed' 
                    : 'bg-teal-500 hover:bg-teal-600 text-gray-900'
                }`}
              >
                {isPredicting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-100" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Predicting...
                  </>
                ) : (
                  'Predict Suitability'
                )}
              </button>
            </div>
          )}
          {suitabilityScore !== null && (
            <div className="p-6 bg-gray-800 rounded-lg shadow-lg border border-teal-500 hover:bg-gray-700/50 transition-colors">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-100 mb-4">
                Suitability Score
              </h2>
              <p className="text-base sm:text-lg">{suitabilityScore}</p>
              <p className="text-teal-400">
                <strong>Category:</strong> {classifySuitability(suitabilityScore).label}
              </p>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {Array.isArray(topNearbyGrids) && topNearbyGrids.length > 0 && (
            <div className="p-6 bg-gray-800 rounded-lg shadow-lg border border-teal-500 hover:bg-gray-700/50 transition-colors">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-100 mb-4">
                Top Nearby Grids
              </h2>
              <ul className="space-y-2 text-sm sm:text-base">
                {topNearbyGrids.map((grid, index) => (
                  <li
                    key={index}
                    className="hover:bg-teal-500/20 p-2 rounded transition-colors"
                  >
                    <strong>Grid ID:</strong> {grid.grid_id}, <strong>Score:</strong> {grid.score.toFixed(2)}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="p-6 bg-gray-800 rounded-lg shadow-lg border border-teal-500">
            <h3 className="text-lg font-semibold text-gray-100 mb-4">Legend</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 rounded" style={{ backgroundColor: "#01BFFF" }}></span>
                High Suitability (75-100)
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 rounded" style={{ backgroundColor: "#FFE600" }}></span>
                Medium Suitability (55-74)
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 rounded" style={{ backgroundColor: "#FF4C4C" }}></span>
                Low Suitability (0-54)
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 rounded" style={{ backgroundColor: "#BA00D6" }}></span>
                Selected Grid
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 p-6 bg-gray-800 rounded-lg shadow-lg border border-teal-500">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <button
            onClick={() => setActiveTab("type")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "type"
                ? "bg-teal-500 text-gray-900"
                : "bg-gray-700 text-gray-100 border border-teal-500 hover:bg-teal-500/20"
            }`}
          >
            Soil Type
          </button>
          <button
            onClick={() => setActiveTab("erosion")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "erosion"
                ? "bg-teal-500 text-gray-900"
                : "bg-gray-700 text-gray-100 border border-teal-500 hover:bg-teal-500/20"
            }`}
          >
            Soil Erosion
          </button>
        </div>
        {activeTab === "type"
          ? renderTable(soilTypeLegend, "Soil Type Score Legend")
          : renderTable(soilErosionLegend, "Soil Erosion Score Legend")}
      </div>
    </div>
  );
};

export default Goalpara;