import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  Tooltip,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import "./MapStyles.css"; // Import external CSS

const ExtendedDynamicLayersMap = () => {
  const [geoData, setGeoData] = useState({});
  const [activeLayers, setActiveLayers] = useState({
    hospitals: true,
    railways: false,
    soil: false,
  });

  // Fetch GeoJSON data for all layers
  useEffect(() => {
    const fetchData = async () => {
      try {
        const hospitals = await axios.get(
          "http://localhost:5000/api/hospitals"
        );
        const railways = await axios.get("http://localhost:5000/api/railways");
        const soil = await axios.get("http://localhost:5000/api/soil");

        setGeoData({
          hospitals: hospitals.data,
          railways: railways.data,
          soil: soil.data,
        });
      } catch (error) {
        console.error("Error fetching geoData:", error);
      }
    };
    fetchData();
  }, []);

  const toggleLayer = (layerName) => {
    setActiveLayers((prev) => ({
      ...prev,
      [layerName]: !prev[layerName],
    }));
  };

  const addNewLayer = (name, data) => {
    setGeoData((prev) => ({
      ...prev,
      [name]: data,
    }));
    setActiveLayers((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const removeLayer = (layerName) => {
    setGeoData((prev) => {
      const updatedGeoData = { ...prev };
      delete updatedGeoData[layerName];
      return updatedGeoData;
    });
    setActiveLayers((prev) => {
      const updatedActiveLayers = { ...prev };
      delete updatedActiveLayers[layerName];
      return updatedActiveLayers;
    });
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const jsonData = JSON.parse(reader.result);
        const layerName = file.name.split(".")[0]; // Use file name as layer name
        addNewLayer(layerName, jsonData);
      };
      reader.readAsText(file);
    }
  };

  const onEachFeature = (feature, layer) => {
    // Highlight feature on hover
    layer.on({
      mouseover: (e) => {
        const layer = e.target;
        layer.setStyle({
          weight: 5,
          color: "#666",
          fillOpacity: 0.7,
        });
      },
      mouseout: (e) => {
        const layer = e.target;
        layer.setStyle({
          weight: 2,
          color: "#3388ff",
          fillOpacity: 0.2,
        });
      },
      click: () => {
        alert(
          `Feature Properties:\n${JSON.stringify(feature.properties, null, 2)}`
        );
      },
    });

    // Bind Tooltip
    if (feature.properties) {
      layer.bindTooltip(feature.properties.NAME || "Unknown Name", {
        sticky: true,
      });
    }
  };

  const renderGeoJSONLayer = (data, name) => (
    <GeoJSON
      key={name}
      data={data}
      style={{
        color: "#3388ff",
        weight: 2,
        fillOpacity: 0.2,
      }}
      onEachFeature={onEachFeature}
    />
  );

  if (Object.keys(geoData).length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="map-container pt-20">
      {/* Custom Legend for Layer Toggle */}
      <div className="custom-legend">
        {Object.keys(geoData).map((layerName) => (
          <div key={layerName} className="layer-control">
            <label>
              <input
                type="checkbox"
                checked={activeLayers[layerName] || false}
                onChange={() => toggleLayer(layerName)}
              />
              {layerName}
            </label>
            <button
              className="delete-btn"
              onClick={() => removeLayer(layerName)}
            >
              Delete
            </button>
          </div>
        ))}
        {/* Upload New Layer */}
        <div>
          <input
            type="file"
            accept=".json,.geojson"
            onChange={handleFileUpload}
            className="upload-input"
          />
        </div>
      </div>

      {/* Map Container */}
      <div className="map-wrapper">
        <MapContainer
          zoom={7}
          minZoom={6}
          maxZoom={15}
          center={[26.2006, 92.9376]}
          style={{ height: "100%", width: "100%" }}
        >
          {/* Base Map */}
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          {/* Render GeoJSON Layers */}
          {Object.keys(geoData).map(
            (layerName) =>
              activeLayers[layerName] &&
              renderGeoJSONLayer(geoData[layerName], layerName)
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default ExtendedDynamicLayersMap;

