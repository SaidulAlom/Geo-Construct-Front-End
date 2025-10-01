import React, { useState } from "react";
import { MapContainer, TileLayer, LayersControl, useMapEvent, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// const MapClickHandler = () => {
//     useMapEvent("click", (e) => {
//         alert(`You clicked the map at ${e.latlng.lat}, ${e.latlng.lng}`);

//     });
//     return null;
// }

const AddMarkerOnClick = () => {
    const [markerPosition, setMarkerPosition] = useState(null);

    // handle map click
    useMapEvent("click", (e) => {
        setMarkerPosition(e.latlng); // udpate marker to the clicked position
    });
    return markerPosition ? <Marker position={markerPosition} /> : null; // set the marker
};

const MapWithLayerControls = () => {
  return (
    <div style={{ height: "500px", width: "100%" }}>
      {/* Initialize the map container */}
      <MapContainer center={[26.2006, 92.9376]} zoom={7} style={{ height: "100%", width: "100%" }}>
        {/* Add layer controls */}
        <LayersControl position="topright">
          {/* OpenStreetMap Layer */}
          <LayersControl.BaseLayer checked name="OpenStreetMap">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
          </LayersControl.BaseLayer>

          {/* Google Maps Layer (streets) */}
          <LayersControl.BaseLayer name="Google Maps(Streets)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="&copy; Google Maps contributors"
            />
          </LayersControl.BaseLayer>

          {/* Google Maps Layer (satellite) */}
          <LayersControl.BaseLayer name="Google Maps(Satellite)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="&copy; Google Maps contributors"
            />
          </LayersControl.BaseLayer>

          {/* Google Maps Layer (terrain) */}
          <LayersControl.BaseLayer name="Google Maps(Terrain)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="&copy; Google Maps contributors"
            />
          </LayersControl.BaseLayer>

          {/* Google Maps Layer (hybrid) */}
          <LayersControl.BaseLayer name="Google Maps(Hybrid)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="&copy; Google Maps contributors"
            />
          </LayersControl.BaseLayer>
        </LayersControl>
        {/* add the click handler */}
        <AddMarkerOnClick/>
      </MapContainer>
    </div>
  );
};

export default MapWithLayerControls;
