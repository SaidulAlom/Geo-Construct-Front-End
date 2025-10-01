import React from "react";
import { MapContainer, TileLayer, ImageOverlay, useMap, VideoOverlay } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const OverlayContent = () => {
  const map = useMap();

  // Define image bounds (southwest and northeast corners)
  const imageBounds = [
    [26.2, 92.93], // Southwest corner (latitude, longitude)
    [26.5, 93.2], // Northeast corner (latitude, longitude)
  ];

  // Define video bounds (similar to image bounds)
  const videoBounds = [
    [26.3, 92.7], // Southwest corner
    [26.7, 93.0], // Northeast corner
  ];

  // Optional: Fit the map to the bounds of the overlay
  React.useEffect(() => {
    map.fitBounds(imageBounds);
  }, [map]);

  return (
    <>
      {/* Image Overlay */}
      <ImageOverlay
        url="https://via.placeholder.com/800x600.png?text=Sample+Image+Overlay"
        bounds={imageBounds}
        opacity={0.7} // Adjust opacity
      />

      {/* Video Overlay */}
      <VideoOverlay
        url="https://www.w3schools.com/html/mov_bbb.mp4"
        bounds={videoBounds}
        opacity={0.8} // Adjust opacity
      />
    </>
  );
};

const OverlayMap = () => {
  return (
    <MapContainer
      center={[26.4, 93.0]}
      zoom={10}
      style={{ height: "600px", width: "100%" }}
    >
      {/* Tile Layer */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {/* Add Overlays */}
      <OverlayContent />
    </MapContainer>
  );
};

export default OverlayMap;
