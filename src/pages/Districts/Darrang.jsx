import React, { useState } from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import inputData from "../../../src/districts_jsons_2/DARRANG.json";

const Darrang = () => {
  const [selectedGrid, setSelectedGrid] = useState(null);
  const [suitabilityScore, setSuitabilityScore] = useState(null);
  const [topNearbyGrids, setTopNearbyGrids] = useState([]);
  const [isPredicting, setIsPredicting] = useState(false);
  const [activeTab, setActiveTab] = useState("details");

  const districtName = "Darrang";

  const classifySuitability = (score) => {
    if (score >= 77) return { label: "High Suitability", color: "#01BFFF" };
    else if (score >= 56) return { label: "Medium Suitability", color: "#FFE600" };
    else return { label: "Low Suitability", color: "red" };
  };

  const getCentroid = (coordinates) => {
    const poly = coordinates[0];
    const [sumX, sumY] = poly.reduce(
      ([xSum, ySum], [x, y]) => [xSum + x, ySum + y],
      [0, 0]
    );
    return [sumX / poly.length, sumY / poly.length];
  };

  const handleGridClick = (grid) => {
    setSelectedGrid(grid);
    setSuitabilityScore(null);
    setTopNearbyGrids([]);
    setActiveTab("details");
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
          return distance <= 0.05;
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-[#222831] min-h-screen">
      <div className="pt-20 text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#EEEEEE]">
          Construction Suitability Prediction
        </h1>
        <h2 className="text-xl sm:text-2xl text-[#76ABAE] mt-2">
          {districtName} District
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Map */}
        <div className="lg:col-span-2">
          <MapContainer
            center={[26.4, 92.3]}
            zoom={9}
            className="h-[500px] w-full rounded-lg shadow-lg z-0"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {inputData.map((grid, index) => {
              const isSelected = selectedGrid?.grid_id === grid.grid_id;
              const isTopNearby = Array.isArray(topNearbyGrids) && 
                topNearbyGrids.some((g) => g.grid_id === grid.grid_id);

              let color = "green";
              if (isSelected) {
                color = "#3A025B";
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
                    fillOpacity: isSelected || isTopNearby ? 0.3 : 0.1,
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

        {/* Right Column - Info Panel */}
        <div className="space-y-6">
          {/* Tab Navigation */}
          <div className="flex border-b border-[#76ABAE]">
            <button
              onClick={() => setActiveTab("details")}
              className={`px-4 py-2 font-medium ${activeTab === "details" ? "text-[#76ABAE] border-b-2 border-[#76ABAE]" : "text-[#EEEEEE]"}`}
            >
              Details
            </button>
            <button
              onClick={() => setActiveTab("results")}
              className={`px-4 py-2 font-medium ${activeTab === "results" ? "text-[#76ABAE] border-b-2 border-[#76ABAE]" : "text-[#EEEEEE]"}`}
            >
              Results
            </button>
            <button
              onClick={() => setActiveTab("legend")}
              className={`px-4 py-2 font-medium ${activeTab === "legend" ? "text-[#76ABAE] border-b-2 border-[#76ABAE]" : "text-[#EEEEEE]"}`}
            >
              Legend
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-4 bg-[#31363F] rounded-lg shadow-lg text-[#EEEEEE]">
            {activeTab === "details" && (
              <>
                {selectedGrid ? (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Grid Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <p><strong>Grid ID:</strong> {selectedGrid.grid_id}</p>
                      <p><strong>Soil Unit:</strong> {selectedGrid.soil_unit}</p>
                      <p><strong>Road Dist:</strong> {selectedGrid.road_dist}</p>
                      <p><strong>Railway Dist:</strong> {selectedGrid.railway_station_dist}</p>
                      <p><strong>Waterbody Dist:</strong> {selectedGrid.waterbody_dist}</p>
                      <p><strong>Health Centre Dist:</strong> {selectedGrid.health_centre_dist}</p>
                      <p><strong>Police Station Dist:</strong> {selectedGrid.police_station_dist}</p>
                      <p><strong>Population Density:</strong> {selectedGrid.population_density}</p>
                      <p><strong>Soil Type Score:</strong> {selectedGrid.soil_type_score}</p>
                      <p><strong>Soil Erosion Score:</strong> {selectedGrid.soil_erosion_score}</p>
                    </div>
                    <button
                      onClick={handlePredict}
                      disabled={isPredicting}
                      className="mt-4 w-full bg-[#76ABAE] text-[#222831] px-4 py-2 rounded-lg hover:bg-[#68a0a3] transition-colors flex items-center justify-center"
                    >
                      {isPredicting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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
                ) : (
                  <div className="text-center py-8">
                    <p>Select a grid on the map to view details</p>
                  </div>
                )}
              </>
            )}

            {activeTab === "results" && (
              <>
                {suitabilityScore !== null ? (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Prediction Results</h3>
                    <div className="mb-6 p-4 bg-[#222831] rounded">
                      <h4 className="font-medium mb-2">Selected Grid Score</h4>
                      <p className="text-2xl font-bold">{suitabilityScore}</p>
                      <p className="text-[#76ABAE]">
                        <strong>Category:</strong> {classifySuitability(suitabilityScore).label}
                      </p>
                    </div>
                    
                    {topNearbyGrids.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Top Nearby Grids</h4>
                        <div className="space-y-2">
                          {topNearbyGrids.map((grid, index) => (
                            <div key={index} className="p-3 bg-[#222831] rounded hover:bg-[#76ABAE]/10 transition-colors">
                              <p><strong>Grid ID:</strong> {grid.grid_id}</p>
                              <p><strong>Score:</strong> {grid.score.toFixed(2)}</p>
                              <p className="text-sm mt-1">
                                <span className="inline-block w-3 h-3 mr-1" style={{ 
                                  backgroundColor: classifySuitability(grid.score).color 
                                }}></span>
                                {classifySuitability(grid.score).label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p>Run a prediction to view results</p>
                  </div>
                )}
              </>
            )}

            {activeTab === "legend" && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Map Legend</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="inline-block w-4 h-4 mr-3" style={{ backgroundColor: "#3A025B" }}></span>
                    <span>Selected Grid</span>
                  </div>
                  <div className="flex items-center">
                    <span className="inline-block w-4 h-4 mr-3" style={{ backgroundColor: "#01BFFF" }}></span>
                    <span>High Suitability (77-96)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="inline-block w-4 h-4 mr-3" style={{ backgroundColor: "#FFE600" }}></span>
                    <span>Medium Suitability (56-76)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="inline-block w-4 h-4 mr-3" style={{ backgroundColor: "red" }}></span>
                    <span>Low Suitability (35-55)</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Darrang;

// import React, { useState } from "react";
// import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import inputData from "../../../src/districts_jsons_2/DARRANG.json";

// const Darrang = () => {
//   const [selectedGrid, setSelectedGrid] = useState(null);
//   const [suitabilityScore, setSuitabilityScore] = useState(null);
//   const [topNearbyGrids, setTopNearbyGrids] = useState([]);
//   const [isPredicting, setIsPredicting] = useState(false);
//   const [activeTab, setActiveTab] = useState("type");

//   const districtName = "Darrang"; // District name constant

//   const classifySuitability = (score) => {
//     if (score >= 77) return { label: "High Suitability", color: "#01BFFF" };
//     else if (score >= 56) return { label: "Medium Suitability", color: "#FFE600" };
//     else return { label: "Low Suitability", color: "red" };
//   };

//   const getCentroid = (coordinates) => {
//     const poly = coordinates[0];
//     const [sumX, sumY] = poly.reduce(
//       ([xSum, ySum], [x, y]) => [xSum + x, ySum + y],
//       [0, 0]
//     );
//     return [sumX / poly.length, sumY / poly.length];
//   };

//   const handleGridClick = (grid) => {
//     setSelectedGrid(grid);
//     setSuitabilityScore(null);
//     setTopNearbyGrids([]);
//   };

//   const handlePredict = async () => {
//     if (!selectedGrid) {
//       alert("Please select a grid first.");
//       return;
//     }

//     setIsPredicting(true);
    
//     const requestData = {
//       grid_id: selectedGrid.grid_id,
//       district: selectedGrid.district,
//       soil_unit: selectedGrid.soil_unit,
//       road_dist: selectedGrid.road_dist,
//       railway_station_dist: selectedGrid.railway_station_dist,
//       waterbody_dist: selectedGrid.waterbody_dist,
//       health_centre_dist: selectedGrid.health_centre_dist,
//       police_station_dist: selectedGrid.police_station_dist,
//       population_density: selectedGrid.population_density,
//       soil_type_score: selectedGrid.soil_type_score,
//       soil_erosion_score: selectedGrid.soil_erosion_score,
//     };

//     try {
//       const response = await fetch("http://127.0.0.1:5000/predict", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(requestData),
//       });

//       const result = await response.json();

//       if (response.ok) {
//         setSuitabilityScore(result.suitability_score);
        
//         const [cx, cy] = getCentroid(selectedGrid.geometry.coordinates);
//         const nearbyGrids = inputData.filter((grid) => {
//           if (grid.grid_id === selectedGrid.grid_id) return false;
//           const [gx, gy] = getCentroid(grid.geometry.coordinates);
//           const distance = Math.sqrt(Math.pow(gx - cx, 2) + Math.pow(gy - cy, 2));
//           return distance <= 0.05;
//         });

//         const batchInputs = nearbyGrids.map((grid) => ({
//           grid_id: grid.grid_id,
//           district: grid.district,
//           soil_unit: grid.soil_unit,
//           road_dist: grid.road_dist,
//           railway_station_dist: grid.railway_station_dist,
//           waterbody_dist: grid.waterbody_dist,
//           health_centre_dist: grid.health_centre_dist,
//           police_station_dist: grid.police_station_dist,
//           population_density: grid.population_density,
//           soil_type_score: grid.soil_type_score,
//           soil_erosion_score: grid.soil_erosion_score,
//         }));

//         const batchResponse = await fetch("http://127.0.0.1:5000/predict/batch", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(batchInputs),
//         });

//         const batchResult = await batchResponse.json();
//         setTopNearbyGrids(batchResult.sort((a, b) => b.score - a.score).slice(0, 5));
//       } else {
//         alert(`Error: ${result.error}`);
//       }
//     } catch (error) {
//       console.error("Error fetching prediction:", error);
//       alert("Failed to get suitability score.");
//     } finally {
//       setIsPredicting(false);
//     }
//   };

//   const soilTypeLegend = [
//     { pattern: "waterbody / marshy land", score: 0.1 },
//     { pattern: "silty / silti", score: 0.4 },
//     { pattern: "aeric fluvaquents / typic udifluvents / fluvaquents / udifluvents", score: 0.3 },
//     { pattern: "fine loamy / coarse loamy", score: 0.9 },
//     { pattern: "sandy", score: 0.6 },
//     { pattern: "clayey", score: 0.4 },
//     { pattern: "silty", score: 0.5 },
//     { pattern: "coarse silty / fine silty", score: 0.8 },
//     { pattern: "typic haplaquepts / haplaquepts / aquic", score: 0.5 },
//     { pattern: "dystrochrepts", score: 0.7 },
//     { pattern: "hapludalf / paleudalfs / kandihumults", score: 0.8 },
//     { pattern: "udipsamments / typic udipsamments", score: 0.7 },
//     { pattern: "skelatal", score: 0.6 },
//     { pattern: "unknown or other", score: 0.5 },
//   ];

//   const soilErosionLegend = [
//     { pattern: "slight (<5)", score: 0.3 },
//     { pattern: "moderate (10–20)", score: 0.6 },
//     { pattern: "severe (>20)", score: 0.9 },
//     { pattern: "unknown or other", score: 0.6 },
//   ];

//   const renderTable = (data, title) => (
//     <div>
//       <h2 className="text-lg sm:text-xl font-semibold text-[#EEEEEE] mb-4 border-b border-[#76ABAE] pb-2">
//         {title}
//       </h2>
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm sm:text-base text-[#EEEEEE]">
//           <thead>
//             <tr className="text-left border-b border-[#76ABAE]">
//               <th className="pb-2 font-semibold">Pattern</th>
//               <th className="pb-2 font-semibold">Score</th>
//             </tr>
//           </thead>
//           <tbody>
//             {data.map((item, idx) => (
//               <tr
//                 key={idx}
//                 className="border-b border-[#76ABAE]/50 hover:bg-[#76ABAE]/10 transition-colors"
//               >
//                 <td className="py-2">{item.pattern}</td>
//                 <td className="py-2">{item.score}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-[#222831] min-h-screen">
//       {/* Header with district name */}
//       <div className="pt-20 text-center mb-8">
//         <h1 className="text-2xl sm:text-3xl font-bold text-[#EEEEEE]">
//           Construction Suitability Prediction
//         </h1>
//         <h2 className="text-xl sm:text-2xl text-[#76ABAE] mt-2">
//           {districtName} District
//         </h2>
//       </div>

//       <MapContainer
//         center={[26.4, 92.3]}  // Darrang coordinates
//         zoom={9}
//         className="h-[400px] sm:h-[500px] w-full mb-6 rounded-lg shadow-lg z-0"
//       >
//         <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//         {inputData.map((grid, index) => {
//           const isSelected = selectedGrid?.grid_id === grid.grid_id;
//           const isTopNearby = Array.isArray(topNearbyGrids) && 
//             topNearbyGrids.some((g) => g.grid_id === grid.grid_id);

//           let color = "green";
//           if (isSelected) {
//             color = "#3A025B"; // Purple color for selected grid
//           } else if (isTopNearby) {
//             const matched = topNearbyGrids.find((g) => g.grid_id === grid.grid_id);
//             const score = matched?.score || 0;
//             color = classifySuitability(score).color;
//           }

//           return (
//             <GeoJSON
//               key={index}
//               data={grid.geometry}
//               style={{
//                 color,
//                 weight: isSelected || isTopNearby ? 2 : 1,
//                 fillOpacity: isSelected || isTopNearby ? 0.3 : 0.1,
//                 fillColor: color,
//               }}
//               eventHandlers={{
//                 click: () => handleGridClick(grid),
//               }}
//             />
//           );
//         })}
//       </MapContainer>

//       {/* Main Content Area */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Left Column */}
//         <div className="space-y-6">
//           {/* Selected Grid Details with Predict Button below */}
//           {selectedGrid && (
//             <div className="space-y-4">
//               <div className="p-6 bg-[#31363F] rounded-lg shadow-lg text-[#EEEEEE] hover:bg-[#76ABAE]/10 transition-colors">
//                 <h2 className="text-lg sm:text-xl font-semibold text-[#EEEEEE] mb-4">
//                   Selected Grid Details
//                 </h2>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
//                   <p><strong>Grid ID:</strong> {selectedGrid.grid_id}</p>
//                   <p><strong>Soil Unit:</strong> {selectedGrid.soil_unit}</p>
//                   <p><strong>Road Distance:</strong> {selectedGrid.road_dist}</p>
//                   <p><strong>Railway Station Distance:</strong> {selectedGrid.railway_station_dist}</p>
//                   <p><strong>Waterbody Distance:</strong> {selectedGrid.waterbody_dist}</p>
//                   <p><strong>Health Centre Distance:</strong> {selectedGrid.health_centre_dist}</p>
//                   <p><strong>Police Station Distance:</strong> {selectedGrid.police_station_dist}</p>
//                   <p><strong>Population Density:</strong> {selectedGrid.population_density}</p>
//                   <p><strong>Soil Type Score:</strong> {selectedGrid.soil_type_score}</p>
//                   <p><strong>Soil Erosion Score:</strong> {selectedGrid.soil_erosion_score}</p>
//                 </div>
//               </div>
              
//               {/* Predict Button */}
//               <div className="flex justify-start">
//                 <button
//                   onClick={handlePredict}
//                   disabled={isPredicting}
//                   className={`px-6 py-3 rounded-lg transition-colors shadow-md w-48 whitespace-nowrap 
//                              flex items-center justify-center min-w-[12rem] ${
//                                isPredicting 
//                                  ? 'bg-[#68a0a3] cursor-not-allowed' 
//                                  : 'bg-[#76ABAE] hover:bg-[#68a0a3] text-[#222831]'
//                              }`}
//                 >
//                   {isPredicting ? (
//                     <>
//                       <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                       </svg>
//                       Predicting...
//                     </>
//                   ) : (
//                     'Predict Suitability'
//                   )}
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Suitability Score */}
//           {suitabilityScore !== null && (
//             <div className="p-6 bg-[#31363F] rounded-lg shadow-lg text-[#EEEEEE] border border-[#76ABAE] hover:bg-[#76ABAE]/10 transition-colors">
//               <h2 className="text-lg sm:text-xl font-semibold text-[#EEEEEE] mb-4">
//                 Suitability Score
//               </h2>
//               <p className="text-base sm:text-lg">{suitabilityScore}</p>
//               <p className="text-[#76ABAE]">
//                 <strong>Category:</strong> {classifySuitability(suitabilityScore).label}
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Right Column */}
//         <div className="space-y-6">
//           {/* Top Nearby Grid Scores */}
//           {Array.isArray(topNearbyGrids) && topNearbyGrids.length > 0 && (
//             <div className="p-6 bg-[#31363F] rounded-lg shadow-lg text-[#EEEEEE] border border-[#76ABAE] hover:bg-[#76ABAE]/10 transition-colors">
//               <h2 className="text-lg sm:text-xl font-semibold text-[#EEEEEE] mb-4">
//                 Top Nearby Grids
//               </h2>
//               <ul className="space-y-2 text-sm sm:text-base">
//                 {topNearbyGrids.map((grid, index) => (
//                   <li
//                     key={index}
//                     className="hover:bg-[#76ABAE]/20 p-2 rounded transition-colors"
//                   >
//                     <strong>Grid ID:</strong> {grid.grid_id}, <strong>Score:</strong> {grid.score.toFixed(2)}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Legend */}
//           <div className="p-6 bg-[#31363F] rounded-lg shadow-lg text-[#EEEEEE] border border-[#76ABAE]">
//             <h3 className="text-lg font-semibold text-[#EEEEEE] mb-4">Legend</h3>
//             <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
//               <div className="flex items-center gap-2">
//                 <span className="inline-block w-4 h-4" style={{ backgroundColor: "#01BFFF" }}></span>
//                 High Suitability (77-96)
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="inline-block w-4 h-4" style={{ backgroundColor: "#FFE600" }}></span>
//                 Medium Suitability (56-76)
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="inline-block w-4 h-4" style={{ backgroundColor: "red" }}></span>
//                 Low Suitability (35-55)
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="inline-block w-4 h-4" style={{ backgroundColor: "#3A025B" }}></span>
//                 Selected Grid
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Soil Type/Erosion Tabs */}
//       <div className="mt-6 p-6 bg-[#31363F] rounded-lg shadow-lg border border-[#76ABAE]">
//         <div className="flex flex-col sm:flex-row gap-4 mb-6">
//           <button
//             onClick={() => setActiveTab("type")}
//             className={`px-4 py-2 rounded-lg transition-colors ${
//               activeTab === "type"
//                 ? "bg-[#76ABAE] text-[#222831]"
//                 : "bg-[#31363F] text-[#EEEEEE] border border-[#76ABAE]"
//             }`}
//           >
//             Soil Type
//           </button>
//           <button
//             onClick={() => setActiveTab("erosion")}
//             className={`px-4 py-2 rounded-lg transition-colors ${
//               activeTab === "erosion"
//                 ? "bg-[#76ABAE] text-[#222831]"
//                 : "bg-[#31363F] text-[#EEEEEE] border border-[#76ABAE]"
//             }`}
//           >
//             Soil Erosion
//           </button>
//         </div>

//         {activeTab === "type"
//           ? renderTable(soilTypeLegend, "Soil Type Score Legend")
//           : renderTable(soilErosionLegend, "Soil Erosion Score Legend")}
//       </div>
//     </div>
//   );
// };

// export default Darrang;