import React, { useEffect, useState } from "react";
import "./styles.css";
import { MapContainer, Marker, TileLayer, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";

const AssamMap = () => {
  const [places, setPlaces] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetching the coordinates from the database API
    fetch("http://localhost:8081/districts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch district data");
        }
        return response.json();
      })
      .then((data) => {
        setPlaces(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching districts:", err);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  // Static markers as fallback
  const markers = [
    {
      geocode: [27.4705, 94.9125],
      popUp: "This is Dibrugarh",
    },
    {
      geocode: [26.7509, 94.2037],
      popUp: "This is Jorhat",
    },
    {
      geocode: [26.1158, 91.7086],
      popUp: "This is Guwahati",
    },
  ];

  const customIcon = new Icon({
    iconUrl: "/pin.png",
    iconSize: [35, 35], // Size of the icon
    iconAnchor: [15, 36], // Point of the icon which will correspond to marker's location
    popupAnchor: [1, -34], // Point from which the popup should open relative to the iconAnchor
  });

  return (
    <div className="max-w-7xl pt-20 mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 bg-[#222831] min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold text-[#EEEEEE] mb-4">
        Assam District Map
      </h1>
      <p className="text-sm sm:text-base text-[#EEEEEE]/80 mb-6">
        Explore key districts in Assam with interactive markers. Click on a marker
        to view the district name. Data is fetched dynamically from our API, with
        fallback markers for Dibrugarh, Jorhat, and Guwahati.
      </p>

      {isLoading ? (
        <div className="text-sm sm:text-base text-[#EEEEEE] text-center p-6">
          Loading map data...
        </div>
      ) : error ? (
        <div className="text-sm sm:text-base text-[#EEEEEE] bg-[#31363F] p-6 rounded-lg shadow-lg border border-[#76ABAE]">
          <p>Error: {error}</p>
          <p>Displaying fallback markers for select districts.</p>
        </div>
      ) : null}

      <MapContainer
        center={[26.2006, 92.9376]}
        zoom={7}
        className="h-[400px] sm:h-[500px] w-full rounded-lg shadow-lg z-0"
      >
        <TileLayer
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {(places.length > 0 ? places : markers).map((marker, index) => (
          <Marker
            key={index}
            position={
              places.length > 0
                ? [marker.latitude, marker.longitude]
                : marker.geocode
            }
            icon={customIcon}
          >
            <Popup>{places.length > 0 ? marker.name : marker.popUp}</Popup>
          </Marker>
        ))}
      </MapContainer>

      <div className="mt-6 p-6 bg-[#31363F] rounded-lg shadow-lg text-[#EEEEEE] border border-[#76ABAE] hover:bg-[#76ABAE]/10 transition-colors">
        <h2 className="text-lg sm:text-xl font-semibold text-[#EEEEEE] mb-4 border-b border-[#76ABAE] pb-2">
          Legend
        </h2>
        <div className="flex items-center gap-2 text-sm sm:text-base">
          <img src="/pin.png" alt="Marker Icon" className="w-6 h-6" />
          <span>District Marker: Click to view the district name in a popup.</span>
        </div>
      </div>
    </div>
  );
};

export default AssamMap;