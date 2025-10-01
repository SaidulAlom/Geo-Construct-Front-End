import React, { useState } from "react";
import { MapContainer, TileLayer, useMapEvents, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { FiMapPin, FiCheck, FiAlertTriangle, FiInfo } from "react-icons/fi";

const PredictionPage = () => {
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [inputs, setInputs] = useState({
    soil_unit: "",
    new_road_dist: "",
    new_railway_dist: "",
    new_waterbody_dist: "",
    new_health_centre_dist: "",
    new_police_station_dist: "",
    population_density: "",
    erosion_Moderate: false,
    erosion_Severe: false,
    erosion_Slight: false,
  });
  const [suitabilityScore, setSuitabilityScore] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const MapClickHandler = () => {
    useMapEvents({
      click: (e) => {
        setLatitude(e.latlng.lat.toFixed(6));
        setLongitude(e.latlng.lng.toFixed(6));
      },
    });
    return null;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInputs({
      ...inputs,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handlePredict = async () => {
    if (!latitude || !longitude) {
      setError("Please select a location on the map");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          latitude: parseFloat(latitude),
          longitude: parseFloat(longitude),
          soil_unit: parseFloat(inputs.soil_unit),
          new_road_dist: parseFloat(inputs.new_road_dist),
          new_railway_dist: parseFloat(inputs.new_railway_dist),
          new_waterbody_dist: parseFloat(inputs.new_waterbody_dist),
          new_health_centre_dist: parseFloat(inputs.new_health_centre_dist),
          new_police_station_dist: parseFloat(inputs.new_police_station_dist),
          population_density: parseFloat(inputs.population_density),
          erosion_Moderate: inputs.erosion_Moderate,
          erosion_Severe: inputs.erosion_Severe,
          erosion_Slight: inputs.erosion_Slight,
        }),
      });

      if (!response.ok) {
        throw new Error("Prediction failed");
      }

      const data = await response.json();
      setSuitabilityScore(data.suitability_score);
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to get suitability score. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score === null) return "#76ABAE";
    if (score > 75) return "#4ade80"; // Green for high scores
    if (score > 50) return "#fbbf24"; // Yellow for medium
    return "#f87171"; // Red for low
  };

  return (
    <div className="min-h-screen bg-[#222831] text-[#EEEEEE] p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-[#76ABAE]">
            GeoConstruct Suitability Prediction
          </h1>
          <p className="text-[#EEEEEE]/80">
            Input location and parameters to analyze construction suitability
          </p>
        </div>

        {/* Map Section */}
        <div className="mb-6 rounded-xl overflow-hidden shadow-xl border border-[#76ABAE]/20">
          <MapContainer 
            center={[26.2, 91.7]} 
            zoom={7} 
            className="h-64 w-full"
          >
            <TileLayer 
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <MapClickHandler />
            {latitude && longitude && (
              <Marker position={[latitude, longitude]} />
            )}
          </MapContainer>
        </div>

        {/* Coordinates */}
        <div className="mb-6 bg-[#31363F] rounded-lg p-4 border border-[#76ABAE]/20">
          <h2 className="text-lg font-medium mb-3 text-[#76ABAE] flex items-center gap-2">
            <FiMapPin /> Selected Location
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#EEEEEE]/80 mb-1">Latitude</label>
              <input
                type="text"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                className="w-full bg-[#222831] border border-[#76ABAE]/30 rounded-lg px-3 py-2 text-[#EEEEEE] focus:ring-2 focus:ring-[#76ABAE] focus:border-transparent"
                placeholder="Click on map to select"
              />
            </div>
            <div>
              <label className="block text-sm text-[#EEEEEE]/80 mb-1">Longitude</label>
              <input
                type="text"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                className="w-full bg-[#222831] border border-[#76ABAE]/30 rounded-lg px-3 py-2 text-[#EEEEEE] focus:ring-2 focus:ring-[#76ABAE] focus:border-transparent"
                placeholder="Click on map to select"
              />
            </div>
          </div>
        </div>

        {/* Input Parameters */}
        <div className="mb-6 bg-[#31363F] rounded-lg p-4 border border-[#76ABAE]/20">
          <h2 className="text-lg font-medium mb-4 text-[#76ABAE]">Input Parameters</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: "Soil Unit", name: "soil_unit" },
              { label: "Road Distance (m)", name: "new_road_dist" },
              { label: "Railway Distance (m)", name: "new_railway_dist" },
              { label: "Waterbody Distance (m)", name: "new_waterbody_dist" },
              { label: "Health Centre Distance (m)", name: "new_health_centre_dist" },
              { label: "Police Station Distance (m)", name: "new_police_station_dist" },
              { label: "Population Density", name: "population_density" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-sm text-[#EEEEEE]/80 mb-1">{field.label}</label>
                <input
                  type="number"
                  name={field.name}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                  value={inputs[field.name]}
                  onChange={handleChange}
                  className="w-full bg-[#222831] border border-[#76ABAE]/30 rounded-lg px-3 py-2 text-[#EEEEEE] focus:ring-2 focus:ring-[#76ABAE] focus:border-transparent"
                />
              </div>
            ))}
          </div>

          <div className="mt-4">
            <h3 className="text-sm font-medium text-[#EEEEEE]/80 mb-2">Erosion Levels</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { label: "Moderate (10-20)", name: "erosion_Moderate" },
                { label: "Severe (>20)", name: "erosion_Severe" },
                { label: "Slight (<5)", name: "erosion_Slight" },
              ].map((field) => (
                <label key={field.name} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name={field.name}
                    checked={inputs[field.name]}
                    onChange={handleChange}
                    className="h-4 w-4 text-[#76ABAE] border-[#76ABAE] rounded focus:ring-[#76ABAE]"
                  />
                  <span>{field.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={handlePredict}
            disabled={isLoading || !latitude || !longitude}
            className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 ${
              isLoading 
                ? "bg-[#76ABAE]/80" 
                : !latitude || !longitude 
                  ? "bg-[#76ABAE]/30 text-[#EEEEEE]/50 cursor-not-allowed" 
                  : "bg-[#76ABAE] hover:bg-[#76ABAE]/90 hover:shadow-[0_0_15px_rgba(118,171,174,0.3)]"
            } transition-all`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Predicting...
              </>
            ) : (
              "Predict Suitability"
            )}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-[#31363F] rounded-lg p-4 border border-red-500/30 flex items-start gap-3">
            <FiAlertTriangle className="text-red-400 mt-1 flex-shrink-0" />
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Results */}
        {suitabilityScore !== null && (
          <div className="bg-[#31363F] rounded-lg p-6 border border-[#76ABAE]/20">
            <h2 className="text-xl font-bold mb-4 text-[#76ABAE] flex items-center gap-2">
              <FiCheck /> Prediction Results
            </h2>
            
            <div className="text-center">
              <div className="text-[#EEEEEE]/80 mb-2">Construction Suitability Score</div>
              <div 
                className="text-5xl font-bold mb-6" 
                style={{ color: getScoreColor(suitabilityScore) }}
              >
                {suitabilityScore}%
              </div>
              
              <div className="w-full bg-[#222831] rounded-full h-3 mb-6">
                <div 
                  className="h-3 rounded-full" 
                  style={{ 
                    width: `${suitabilityScore}%`,
                    backgroundColor: getScoreColor(suitabilityScore)
                  }}
                ></div>
              </div>

              <div className="text-sm text-[#EEEEEE]/80">
                {suitabilityScore > 75 ? (
                  <span className="text-green-400">Excellent construction suitability</span>
                ) : suitabilityScore > 50 ? (
                  <span className="text-yellow-400">Good construction suitability</span>
                ) : suitabilityScore > 25 ? (
                  <span className="text-orange-400">Moderate construction suitability</span>
                ) : (
                  <span className="text-red-400">Low construction suitability</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 bg-[#31363F]/50 rounded-lg p-4 border border-[#76ABAE]/10 flex items-start gap-3">
          <FiInfo className="text-[#76ABAE] mt-1 flex-shrink-0" />
          <p className="text-[#EEEEEE]/80">
            <strong>How to use:</strong> Click on the map to select a location, fill in the required parameters, 
            and click "Predict Suitability" to get your construction suitability score.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PredictionPage;