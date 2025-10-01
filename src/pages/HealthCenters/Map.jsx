import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  LayersControl,
  GeoJSON,
  useMapEvent,
  Marker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import { Icon } from "leaflet";

// Component to add markers dynamically on map clicks
const AddMarkerOnClick = () => {
  const [markers, setMarkers] = useState([]);

  const customIcon = new Icon({
    iconUrl: "/pin.png", // Correct path for public folder
    iconSize: [35, 35],
    iconAnchor: [15, 36],
    popupAnchor: [1, -34],
  });

  // Add marker at click location
  useMapEvent("click", (e) => {
    setMarkers((prevMarkers) => [...prevMarkers, e.latlng]);
  });

  return (
    <>
      {markers.map((position, index) => (
        <Marker key={index} position={position} icon={customIcon}>
          <Popup>
            You clicked here at {position.lat.toFixed(4)}, {position.lng.toFixed(4)}!
          </Popup>
        </Marker>
      ))}
    </>
  );
};

const Map = () => {
  const [geoData, setGeoData] = useState(null);

  useEffect(() => {
    const fetchGeoData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/health_centers"
        );
        setGeoData(response.data);
      } catch (error) {
        console.error("Error fetching geoData:", error);
      }
    };
    fetchGeoData();
  }, []);

  if (!geoData) {
    return <div>Loading map data...</div>;
  }

  // Bind popup to each GeoJSON feature
  const onEachFeature = (feature, layer) => {
    if (feature.properties && feature.properties.NAME) {
      layer.bindPopup(
        `<strong>Health Center Name:</strong> ${feature.properties.NAME}<br />
         <strong>Type:</strong> ${feature.properties.TYP || "N/A"}<br />
         <strong>District:</strong> ${feature.properties.DIST_NAME || "N/A"}`
      );
    }
  };

  return (
    <div style={{ height: "800px", width: "100%" }}>
      <MapContainer
        center={[26.2006, 92.9376]} // Assam coordinates
        zoom={8}
        style={{ height: "800px", width: "100%" }}
      >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="OpenStreetMap">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Google Maps (Streets)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="&copy; Google Maps contributors"
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Google Maps (Satellite)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="&copy; Google Maps contributors"
            />
          </LayersControl.BaseLayer>

          {/* GeoJSON layer showing health centers */}
          <GeoJSON data={geoData} onEachFeature={onEachFeature} />
        </LayersControl>

        {/* Allow user to add markers dynamically */}
        <AddMarkerOnClick />
      </MapContainer>
    </div>
  );
};

export default Map;
