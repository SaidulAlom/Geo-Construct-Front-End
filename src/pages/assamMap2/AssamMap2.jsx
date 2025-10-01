import React, { useEffect, useState } from "react";
import MapComponent from "./MapComponent";

const AssamMap2 = () => {
  const [geoData, setGeoData] = useState(null);

  useEffect(() => {
    fetch("/Assam.geojson")
      .then((response) => response.json())
      .then((data) => {
        setGeoData(data);
      })
      .catch((error) => console.error("Error loading GeoJSON:", error));
  }, []);

  return (
    <div>
      <h1>Specific Location in Assam</h1>
      <MapComponent geoData={geoData} />
    </div>
  );
};

export default AssamMap2;
