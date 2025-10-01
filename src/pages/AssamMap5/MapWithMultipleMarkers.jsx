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

const AddMarkerOnClick = () => {
  const [markers, setMarkers] = useState([]);

  const customIcon = new Icon({
    iconUrl: "../../../pin.png", //Files in the public directory are served at the root path. Instead of /public/pin.png, use /pin.png.
    iconSize: [35, 35], // Size of the icon
    iconAnchor: [15, 36], // Point of the icon which will correspond to marker's location
    popupAnchor: [1, -34], // Point from which the popup should open relative to the iconAnchor
  });

  // Handle map clicks to add markers
  useMapEvent("click", (e) => {
    setMarkers((prevMarkers) => [...prevMarkers, e.latlng]);
  });

  return (
    <>
      {markers.map((position, index) => (
        <Marker key={index} position={position} icon={customIcon}>
          <Popup>
            You clicked here at {position.lat}, {position.lng}!
          </Popup>
        </Marker>
      ))}
    </>
  );
};

const MapWithMultipleMarkers = () => {
  const [geoData, setGeoData] = useState(null);

  // Fetch GeoJSON data from the backend
  useEffect(() => {
    const fetchGeoData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/hospitals"); // Backend API URL
        setGeoData(response.data); // Store GeoJSON data
      } catch (error) {
        console.error("Error fetching geoData:", error);
      }
    };
    fetchGeoData();
  }, []);

  // Show a loading state while the GeoJSON data is being fetched
  if (!geoData) {
    return <div>Loading...</div>;
  }

  const onEachFeature = (feature, layer) => {
    if (feature.properties && feature.properties.NAME) {
      // Add a popup with the hospital name
      layer.bindPopup(
        `<strong>Health Center Name:</strong> ${feature.properties.NAME}<br />
         <strong>Type:</strong> ${feature.properties.TYP || "N/A"}<br />
         <strong>District:</strong> ${feature.properties.DIST_NAME || "N/A"}`
      );
    }
  };

  return (
    <div style={{ height: "800px", width: "100%" }}>
      {/* Map Container */}
      <MapContainer
        center={[26.2006, 92.9376]} // Center the map (Assam region)
        zoom={7}
        style={{ height: "800px", width: "100%" }}
      >
        {/* Layer Control for Multiple Base Layers */}
        <LayersControl position="topright">
          {/* OpenStreetMap Base Layer */}
          <LayersControl.BaseLayer checked name="OpenStreetMap">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
          </LayersControl.BaseLayer>

          {/* Google Maps (Streets) Base Layer */}
          <LayersControl.BaseLayer name="Google Maps (Streets)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="&copy; Google Maps contributors"
            />
          </LayersControl.BaseLayer>

          {/* Google Maps (Satellite) Base Layer */}
          <LayersControl.BaseLayer name="Google Maps (Satellite)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="&copy; Google Maps contributors"
            />
          </LayersControl.BaseLayer>
          {/* GeoJSON Layer with Clickable Features */}
          <GeoJSON data={geoData} onEachFeature={onEachFeature} />
        </LayersControl>

        {/* GeoJSON Layers */}
        {/* {geoData.features &&
          geoData.features.map((feature, index) => (
            <GeoJSON key={index} data={feature} />
          ))} */}

        {/* Dynamic Marker Adding */}
        <AddMarkerOnClick />
      </MapContainer>
    </div>
  );
};

export default MapWithMultipleMarkers;
