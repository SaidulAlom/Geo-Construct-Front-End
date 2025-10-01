import React from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapComponent = ({ geoData }) => {
  return (
    <MapContainer
      style={{ height: "600px", width: "100%" }}
      center={[26.2, 92.9]} // Center on Assam
      zoom={7}
    >
      {/* Tile Layer */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; Map data © <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      {/* GeoJSON Layer */}
      {geoData && (
        <GeoJSON
          data={geoData}
          style={{
            color: "blue",
            weight: 2,
            fillOpacity: 0.4,
          }}
        />
      )}
    </MapContainer>
  );
};

export default MapComponent;
