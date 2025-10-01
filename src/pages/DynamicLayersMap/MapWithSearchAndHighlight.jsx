import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import "./MapStyles.css";

// Component to handle searching and zooming
const DistrictSearch = ({ geoData, setFilteredGeoData }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    const foundDistrict = geoData.features.find((feature) =>
      feature.properties.NAME.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (foundDistrict) {
      setFilteredGeoData({
        type: "FeatureCollection",
        features: [foundDistrict], // Only the searched district
      });
    } else {
      alert("No matching district found!");
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search for a district..."
        className="search-input"
      />
      <button onClick={handleSearch} className="search-btn">
        Search
      </button>
    </div>
  );
};

// Component to zoom to the searched district
const ZoomToFeature = ({ geoData }) => {
  const map = useMap();

  useEffect(() => {
    if (geoData && geoData.features.length > 0) {
      const bounds = new L.GeoJSON(geoData).getBounds();
      map.fitBounds(bounds);
    }
  }, [geoData, map]);

  return null;
};

const MapWithSearchAndHighlight = () => {
  const [geoData, setGeoData] = useState(null);
  const [filteredGeoData, setFilteredGeoData] = useState(null);

  // Fetch GeoJSON data for districts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/districts"); // Replace with your endpoint
        setGeoData(response.data);
        setFilteredGeoData(response.data); // Initially show all districts
      } catch (error) {
        console.error("Error fetching geoData:", error);
      }
    };
    fetchData();
  }, []);

  if (!geoData) {
    return <div>Loading...</div>;
  }

  const getStyle = (feature) => {
    // Highlight the searched district
    return {
      color: "#ff7800",
      weight: 5,
      fillColor: "#ffcc00",
      fillOpacity: 0.8,
    };
  };

  return (
    <div className="map-container">
      {/* Search Input */}
      <DistrictSearch
        geoData={geoData}
        setFilteredGeoData={setFilteredGeoData}
      />

      {/* Map Container */}
      <div className="map-wrapper">
        <MapContainer
          center={[26.2006, 92.9376]}
          zoom={7}
          style={{ height: "100%", width: "100%" }}
        >
          {/* Base Map */}
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          {/* Zoom to Feature */}
          {filteredGeoData && <ZoomToFeature geoData={filteredGeoData} />}

          {/* Render Filtered GeoJSON Layer */}
          {filteredGeoData && (
            <GeoJSON data={filteredGeoData} style={getStyle} />
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default MapWithSearchAndHighlight;
