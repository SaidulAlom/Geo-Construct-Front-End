import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  Tooltip,
  useMap,
  FeatureGroup,
} from "react-leaflet";
import { EditControl } from "react-leaflet-draw";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import axios from "axios";
import "./MapStyles.css";

const DistrictSearch = ({ geoData, setHighlightedDistrict }) => {
  const [selectedDistrict, setSelectedDistrict] = useState("");

  // Get unique district names
  const districtNames = geoData?.features
    ? [...new Set(geoData.features.map((feature) => feature.properties.Dist_Name))].sort()
    : [];

  const handleSelect = (e) => {
    const districtName = e.target.value;
    setSelectedDistrict(districtName);

    if (!geoData || !geoData.features) return;

    const foundDistrict = geoData.features.find(
      (feature) => feature.properties.Dist_Name === districtName
    );

    if (foundDistrict) {
      setHighlightedDistrict(foundDistrict);
    } else {
      setHighlightedDistrict(null);
    }
  };

  return (
    <div className="search-container bg-white border border-gray-300 rounded-lg shadow-md p-4">
      <select
        value={selectedDistrict}
        onChange={handleSelect}
        className="search-input w-full p-2 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        <option value="" disabled>
          Select a district...
        </option>
        {districtNames.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
};

const ZoomToFeature = ({ feature }) => {
  const map = useMap();

  useEffect(() => {
    if (feature) {
      const bounds = new L.GeoJSON(feature).getBounds();
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [feature, map]);

  return null;
};

const CombinedMap = () => {
  const [geoData, setGeoData] = useState(null);
  const [highlightedDistrict, setHighlightedDistrict] = useState(null);
  const [shapes, setShapes] = useState([]);
  const [activeTool, setActiveTool] = useState(null); // 'search' or 'draw'

  // Fetch GeoJSON data for districts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/districts");
        setGeoData(response.data);
      } catch (error) {
        console.error("Error fetching geoData:", error);
      }
    };
    fetchData();
  }, []);

  // Handle shape creation
  const handleCreated = (e) => {
    const { layerType, layer } = e;
    let shape = null;

    if (layerType === "polyline") {
      shape = {
        type: "polyline",
        coordinates: layer.getLatLngs(),
      };
    } else if (layerType === "polygon") {
      shape = {
        type: "polygon",
        coordinates: layer.getLatLngs(),
      };
    } else if (layerType === "circle") {
      shape = {
        type: "circle",
        center: layer.getLatLng(),
        radius: layer.getRadius(),
      };
    } else if (layerType === "marker") {
      shape = {
        type: "marker",
        position: layer.getLatLng(),
      };
    }

    if (shape) {
      setShapes((prevShapes) => [...prevShapes, shape]);
    }
  };

  // Handle shape edit
  const handleEdited = (e) => {
    const layers = e.layers;
    const updatedShapes = [...shapes];

    layers.eachLayer((layer) => {
      const index = shapes.findIndex((shape) => {
        if (shape.type === "marker") {
          return shape.position.equals(layer.getLatLng());
        } else if (shape.type === "circle") {
          return shape.center.equals(layer.getLatLng()) && shape.radius === layer.getRadius();
        } else {
          return JSON.stringify(shape.coordinates) === JSON.stringify(layer.getLatLngs());
        }
      });

      if (index !== -1) {
        if (layer instanceof L.Polyline) {
          updatedShapes[index] = {
            type: layer instanceof L.Polygon ? "polygon" : "polyline",
            coordinates: layer.getLatLngs(),
          };
        } else if (layer instanceof L.Circle) {
          updatedShapes[index] = {
            type: "circle",
            center: layer.getLatLng(),
            radius: layer.getRadius(),
          };
        } else if (layer instanceof L.Marker) {
          updatedShapes[index] = {
            type: "marker",
            position: layer.getLatLng(),
          };
        }
      }
    });

    setShapes(updatedShapes);
  };

  // Handle shape deletion
  const handleDeleted = (e) => {
    const layers = e.layers;
    const remainingShapes = shapes.filter((shape) => {
      let shouldKeep = true;

      layers.eachLayer((layer) => {
        if (shape.type === "marker" && shape.position.equals(layer.getLatLng())) {
          shouldKeep = false;
        } else if (
          shape.type === "circle" &&
          shape.center.equals(layer.getLatLng()) &&
          shape.radius === layer.getRadius()
        ) {
          shouldKeep = false;
        } else if (
          (shape.type === "polygon" || shape.type === "polyline") &&
          JSON.stringify(shape.coordinates) === JSON.stringify(layer.getLatLngs())
        ) {
          shouldKeep = false;
        }
      });

      return shouldKeep;
    });

    setShapes(remainingShapes);
  };

  const getDistrictStyle = (feature) => {
    if (highlightedDistrict && feature === highlightedDistrict) {
      return {
        color: "#6688FF", // Light blue for highlight
        weight: 5,
        fillColor: "#A3BFFA", // Light blue-gray
        fillOpacity: 0.8,
      };
    }
    return {
      color: "#4B5EAA", // Dark gray-blue
      weight: 2,
      fillColor: "#D3D3D3", // Medium gray
      fillOpacity: 0.2,
    };
  };

  const onEachDistrictFeature = (feature, layer) => {
    layer.on({
      mouseover: (e) => {
        const layer = e.target;
        layer.setStyle({
          weight: 5,
          color: "#4B5EAA",
          fillOpacity: 0.7,
        });
      },
      mouseout: (e) => {
        const layer = e.target;
        layer.setStyle(getDistrictStyle(feature));
      },
      click: () => {
        setHighlightedDistrict(feature);
      },
    });

    if (feature.properties) {
      layer.bindTooltip(feature.properties.Dist_Name || "Unknown", {
        sticky: true,
      });
    }
  };

  return (
    <div className="map-container flex flex-col h-screen bg-gray-100">
      <div className="map-controls flex space-x-2 p-4 bg-white shadow-md">
        <button
          className={`control-btn px-4 py-2 rounded-md text-gray-700 bg-gray-200 hover:bg-blue-300 transition-colors ${
            activeTool === "search" ? "bg-blue-300" : ""
          }`}
          onClick={() => setActiveTool(activeTool === "search" ? null : "search")}
        >
          Search Districts
        </button>
        <button
          className={`control-btn px-4 py-2 rounded-md text-gray-700 bg-gray-200 hover:bg-blue-300 transition-colors ${
            activeTool === "draw" ? "bg-blue-300" : ""
          }`}
          onClick={() => setActiveTool(activeTool === "draw" ? null : "draw")}
        >
          Drawing Tools
        </button>
      </div>

      {activeTool === "search" && geoData && (
        <DistrictSearch geoData={geoData} setHighlightedDistrict={setHighlightedDistrict} />
      )}

      <div className="map-wrapper flex-grow relative">
        <MapContainer
          center={[26.2006, 92.9376]}
          zoom={7}
          style={{ height: "100%", width: "100%" }}
          className="bg-white border border-gray-300"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />

          {highlightedDistrict && <ZoomToFeature feature={highlightedDistrict} />}

          {geoData && (
            <GeoJSON
              data={geoData}
              style={getDistrictStyle}
              onEachFeature={onEachDistrictFeature}
            />
          )}

          {activeTool === "draw" && (
            <FeatureGroup>
              <EditControl
                position="topright"
                onCreated={handleCreated}
                onEdited={handleEdited}
                onDeleted={handleDeleted}
                draw={{
                  polyline: true,
                  polygon: true,
                  circle: true,
                  marker: true,
                  rectangle: false,
                  circlemarker: false,
                }}
              />
            </FeatureGroup>
          )}
        </MapContainer>
      </div>

      <div className="shapes-panel bg-white border-t border-gray-300 p-4 max-h-60 overflow-y-auto">
        <h3 className="text-lg font-semibold text-gray-700">Drawn Shapes ({shapes.length})</h3>
        <ul className="mt-2 space-y-1 text-gray-600">
          {shapes.map((shape, index) => (
            <li key={index} className="text-sm">
              {shape.type} - {JSON.stringify(shape)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CombinedMap;