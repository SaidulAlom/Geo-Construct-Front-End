import React from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import GridLayer from "./GridLayer"; // Assuming GridLayer is in the same directory
import "leaflet/dist/leaflet.css";

const MyMap = () => {
  return (
    <div className="min-h-screen bg-[#222831] text-[#EEEEEE] flex flex-col">
      {/* Header */}
      <header className="text-center py-8 bg-[#76ABAE]/10">
        <h1 className="text-4xl md:text-5xl py-20 font-bold text-[#76ABAE]">
          GeoConstruct Map
        </h1>
        <p className="text-lg md:text-xl text-[#EEEEEE]/70 mt-2">
          Visualize districts and grids for construction suitability
        </p>
      </header>

      {/* Map Container */}
      <div className="flex-1">
        <MapContainer
          center={[26.002, 92.9376]}
          zoom={9}
          minZoom={8}
          className="w-full h-full"
          style={{ height: "calc(100vh - 112px)" }} // Adjust height for header
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />
          <GridLayer />
        </MapContainer>
      </div>

      {/* Footer (Optional) */}
      <footer className="text-center py-4 text-sm text-[#EEEEEE]/50 bg-[#76ABAE]/5">
        © 2025 GeoConstruct. All rights reserved.
      </footer>
    </div>
  );
};

export default MyMap;
