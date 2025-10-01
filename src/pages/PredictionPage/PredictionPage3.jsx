import { useState, useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import districtsData from "../../districts.json";
import gridsData from "../../grids.json";
import { FiSearch, FiMapPin, FiGrid, FiCheckCircle } from "react-icons/fi";

const PredictionPage3 = () => {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [selectedGrid, setSelectedGrid] = useState(null);
  const [gridData, setGridData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);

  useEffect(() => {
    if (selectedDistrict) {
      const grids = gridsData.features.filter(
        grid => grid.properties.district === selectedDistrict.properties.name
      );
      setGridData(grids);
      setSelectedGrid(null);
      setPredictionResult(null);
    } else {
      setGridData([]);
    }
  }, [selectedDistrict]);

  const highlightFeature = (e) => {
    const layer = e.target;
    layer.setStyle({
      weight: 3,
      color: "#76ABAE",
      fillOpacity: 0.7
    });
    setSelectedDistrict(layer.feature);
  };

  const resetHighlight = (e) => {
    e.target.setStyle({
      weight: 1,
      color: "#76ABAE",
      fillOpacity: 0.2
    });
  };

  const selectGrid = (e) => {
    const layer = e.target;
    layer.setStyle({
      weight: 3,
      color: "#76ABAE",
      fillOpacity: 0.7
    });
    setSelectedGrid(layer.feature);
    setPredictionResult(null);
  };

  const resetGridHighlight = (e) => {
    e.target.setStyle({
      weight: 1,
      color: "#76ABAE",
      fillOpacity: 0.3
    });
  };

  const predictSuitability = async () => {
    if (!selectedGrid) return;
    
    setIsLoading(true);
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grid_id: selectedGrid.properties.grid_id }),
      });
      
      const result = await response.json();
      setPredictionResult(result);
    } catch (error) {
      console.error("Prediction error:", error);
      setPredictionResult({ error: "Failed to get prediction" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    const district = districtsData.features.find(d => 
      d.properties.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSelectedDistrict(district || null);
  };

  return (
    <div className="w-full h-screen flex flex-col bg-[#222831]">
      {/* Header Section */}
      <div className="bg-[#31363F] p-4 py-20 text-[#EEEEEE] border-b border-[#76ABAE]/30">
        <h1 className="text-2xl font-bold">Construction Suitability Predictor</h1>
        <p className="text-[#EEEEEE]/80">Select a district and grid to analyze suitability</p>
      </div>

      {/* Search and Info Panel */}
      <div className="p-4 bg-[#31363F] shadow-md flex flex-col md:flex-row gap-4 items-start md:items-center border-b border-[#76ABAE]/20">
        <div className="relative flex-grow max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-[#76ABAE]" />
          </div>
          <input
            type="text"
            placeholder="Search District..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-10 pr-4 py-2 w-full bg-[#222831] border border-[#76ABAE]/30 rounded-lg focus:ring-2 focus:ring-[#76ABAE] focus:border-[#76ABAE] text-[#EEEEEE] placeholder-[#76ABAE]/50"
          />
          <button 
            onClick={handleSearch}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#76ABAE] hover:bg-[#76ABAE]/80 text-[#222831] px-3 py-1 rounded-md text-sm font-medium"
          >
            Search
          </button>
        </div>

        <div className="flex flex-wrap gap-2 text-sm">
          {selectedDistrict && (
            <div className="bg-[#222831] text-[#76ABAE] px-3 py-1 rounded-full flex items-center gap-1 border border-[#76ABAE]/30">
              <FiMapPin className="text-[#76ABAE]" />
              <span>{selectedDistrict.properties.name}</span>
            </div>
          )}
          {selectedGrid && (
            <div className="bg-[#222831] text-[#76ABAE] px-3 py-1 rounded-full flex items-center gap-1 border border-[#76ABAE]/30">
              <FiGrid className="text-[#76ABAE]" />
              <span>Grid #{selectedGrid.properties.grid_id}</span>
            </div>
          )}
          {predictionResult && !predictionResult.error && (
            <div className="bg-[#222831] text-[#76ABAE] px-3 py-1 rounded-full flex items-center gap-1 border border-[#76ABAE]/30">
              <FiCheckCircle className="text-[#76ABAE]" />
              <span>Score: {predictionResult.score}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-grow relative">
        <MapContainer 
          center={[26.2, 92.9]} 
          zoom={7} 
          className="w-full h-full"
          style={{ zIndex: 0 }}
        >
          <TileLayer 
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          <GeoJSON 
            data={districtsData} 
            style={{
              weight: 1,
              color: "#76ABAE",
              fillOpacity: 0.2,
              fillColor: "#76ABAE"
            }}
            onEachFeature={(feature, layer) => {
              layer.on({
                click: highlightFeature,
                mouseout: resetHighlight
              });
            }} 
          />
          
          {selectedDistrict && gridData.length > 0 && (
            <GeoJSON 
              data={{ type: "FeatureCollection", features: gridData }} 
              style={{
                weight: 1,
                color: "#76ABAE",
                fillOpacity: 0.3,
                fillColor: "#76ABAE"
              }}
              onEachFeature={(feature, layer) => {
                layer.on({
                  click: selectGrid,
                  mouseout: resetGridHighlight
                });
              }} 
            />
          )}
        </MapContainer>
      </div>

      {/* Action Panel */}
      <div className="p-4 bg-[#31363F] border-t border-[#76ABAE]/20 flex justify-between items-center">
        <div className="text-sm text-[#EEEEEE]/80">
          {selectedGrid ? (
            <span>Selected: Grid #{selectedGrid.properties.grid_id}</span>
          ) : selectedDistrict ? (
            <span>Please select a grid within {selectedDistrict.properties.name}</span>
          ) : (
            <span>Please select a district to begin</span>
          )}
        </div>
        
        <button 
          onClick={predictSuitability} 
          disabled={!selectedGrid || isLoading}
          className={`px-6 py-2 rounded-lg font-medium text-[#222831] flex items-center gap-2 ${
            !selectedGrid ? "bg-[#76ABAE]/50 cursor-not-allowed" : 
            isLoading ? "bg-[#76ABAE]/80" : "bg-[#76ABAE] hover:bg-[#76ABAE]/90"
          } transition-colors`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-[#222831]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            "Predict Suitability"
          )}
        </button>
      </div>

      {/* Prediction Result Modal */}
      {predictionResult && (
        <div className="fixed inset-0 bg-[#222831]/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#31363F] rounded-xl p-6 max-w-md w-full shadow-2xl border border-[#76ABAE]/30">
            <h3 className="text-xl font-bold mb-4 text-[#EEEEEE]">Prediction Result</h3>
            
            {predictionResult.error ? (
              <div className="text-red-400">{predictionResult.error}</div>
            ) : (
              <>
                <div className="mb-4 text-[#EEEEEE]/80">
                  <div>Selected Grid:</div>
                  <div className="font-medium text-[#EEEEEE]">#{selectedGrid.properties.grid_id}</div>
                </div>
                
                <div className="mb-6">
                  <div className="text-[#EEEEEE]/80">Suitability Score:</div>
                  <div className="text-4xl font-bold text-[#76ABAE] my-2">
                    {predictionResult.score}%
                  </div>
                  <div className="w-full bg-[#222831] rounded-full h-2.5">
                    <div 
                      className="bg-[#76ABAE] h-2.5 rounded-full" 
                      style={{ width: `${predictionResult.score}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="text-sm text-[#EEEEEE]/70 mb-4">
                  {predictionResult.score > 75 ? "Excellent construction suitability" :
                   predictionResult.score > 50 ? "Good construction suitability" :
                   predictionResult.score > 25 ? "Moderate construction suitability" :
                   "Low construction suitability"}
                </div>
              </>
            )}
            
            <button 
              onClick={() => setPredictionResult(null)}
              className="w-full mt-4 bg-[#76ABAE] hover:bg-[#76ABAE]/90 text-[#222831] py-2 rounded-lg font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictionPage3;