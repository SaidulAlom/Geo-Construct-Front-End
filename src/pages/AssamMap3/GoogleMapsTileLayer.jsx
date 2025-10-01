import React from "react";
import { MapContainer, TileLayer,Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const GoogleMapsTileLayer = () => {
  return (
    <div style={{ height: "500px", width: "100%" }}>
      {/* Initialize the map container */}
      <MapContainer center={[26.2006, 92.9376]} zoom={7} style={{ height: "100%", width: "100%" }}>
        {/* Google Maps tiles */}
        <TileLayer
          url="http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
          subdomains={["mt0", "mt1", "mt2", "mt3"]}
          attribution="&copy; Google Maps contributors"
        />

        {/* adding marker with popup */}
        <Marker position={[26.2006, 92.9376]}>
          <Popup> This is Assam </Popup>
        </Marker>

        {/* adding a circle */}
        <Circle center={[26.2, 92.9]}
        pathOptions={{color: "green", fillColor: "#add8e6", fillOpacity: 0.5}}
        radius={10000}
        />

      </MapContainer>
    </div>
  );
};

export default GoogleMapsTileLayer;

// other google map tile types:
// lyrs=m → Streets
// lyrs=s → Satellite
// lyrs=p → Terrain
// lyrs=y → Hybrid