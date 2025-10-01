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
import SoilLegend from "./SoilLegend";
import "./soil-legend.css";

const AddMarkerOnClick = () => {
  const [markers, setMarkers] = useState([]);

  const customIcon = new Icon({
    iconUrl: "/pin.png",
    iconSize: [35, 35],
    iconAnchor: [15, 36],
    popupAnchor: [1, -34],
  });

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

const Map = () => {
  const [geoData, setGeoData] = useState(null);
  const [selectedSoilType, setSelectedSoilType] = useState(null);

  useEffect(() => {
    const fetchGeoData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/soil");
        setGeoData(response.data);
      } catch (error) {
        console.error("Error fetching geoData:", error);
      }
    };
    fetchGeoData();
  }, []);

  // Color palette generation
  const generateColorPalette = (count) => {
    const baseColors = [
      "#E6E6E6", "#D3D3D3", "#B0B0B0", "#7A7A7A", "#A3BFFA",
      "#6688FF", "#4B5EAA", "#B3C8FF", "#C6D9FF", "#D9E6FF",
    ];
    const colors = [];
    for (let i = 0; i < count; i++) {
      colors.push(baseColors[i % baseColors.length]);
    }
    return colors;
  };

  // Create color map for soil types
  const soilTypes = [
    "Clayey, Typic Hapludalf - Loamy skeletal, Typic Dystrochrepts",
    "Clayey,Typic Haplohumults-Loamy-skeletal,Udorthents",
    "Clayey,Typic Kandihumults-Fine-loamy,Typic Dystrochrepts",
    "Coarse Silty, Mollic Fluvaquents - Coarse loamy, Aquic Udifluvents",
    "Coarse Silty, Typic Fluvaquents - Sandy, Aquic Udifluvents",
    "Coarse loamy , Typic Fluvaquents- Fine loamy, Aeric Haplaquepts",
    "Coarse loamy , Typic Fluvaquents- Coarse Silty, Typic Haplaquepts",
    "Coarse loamy ,Dystric Eutrochrepts - Fine loamy, Aeric Haplaquepts",
    "Coarse loamy ,Typic Udifluvents-Fine loamy, Typic Haplaquepts",
    "Coarse loamy Typic Dystrochrepts-Clayey, Typic Hapludalf",
    "Coarse loamy Typic Hapludalf-Fine Ruptic Alfic Eutrochrepts",
    "Coarse loamy, Aeric Haplaquepts - Typic Udipsamments",
    "Coarse loamy, Aeric Fluvaquents - Fine loamy, Typic Haplaquepts",
    "Coarse loamy, Aeric Fluvaquents - Fine loamy, Typic Udifluvents",
    "Coarse loamy, Aquic Udifluvents - Fine loamy, Typic Fluvaquents",
    "Coarse loamy, Typic Dystrochrepts - Fine- loamy, Typic Dystrochrepts",
    "Coarse loamy, Umbric Dystrochrepts - Coarse loamy, Aeric Haplaquepts",
    "Coarse-loamy,Aquic Udifluvents-Fine-silty Typic Fluvaquents",
    "Coarse-loamy,Mollic Fluvaquents-Coarse-silty-Aeric Fluvaquents",
    "Coarse-loamy,Mollic udifluvents-Fine-loamy Typic Haplaquepts",
    "Coarse-loamy,Typic fluvaquents-Fine-loamy Dystric Eotrochrepts",
    "Coarse-silty,Aeric Fluvaquents-Sandy,Typic Udifluvents",
    "Coarse-silty,Aquic Udifluvents-Fine-loamy,Typic Haplaquents",
    "Coarse-silty,Typic udifluvents-Coarse-loamy,Typic Fluvaquents",
    "Fine loamy ,Dystric Eutrochrepts - Coarse loamy, Typic Haplaquepts",
    "Fine loamy, Typic Haplaquepts - Fine- Silty, Typic Fluvaquents",
    "Fine loamy, Typic Haplaquepts - Fine Silty, Aeric Fluvaquents",
    "Fine loamy, Typic Haplaquepts - Sandy, Aeric Fluvaquents",
    "Fine loamy, Aeric Fluvaquents - Coarse loamy, Aeric Haplaquepts",
    "Fine loamy, Aeric Haplaquepts - Coarse loamy, Aeric Udifluvents",
    "Fine loamy, Aeric Haplaquepts - Coarse loamy, Typic Dystrochrepts",
    "Fine loamy, Aeric Fluvaquents - Coarse loamy, Typic Haplaquepts",
    "Fine loamy, Aeric Fluvaquents - Coarse loamy, Aeric Haplaquepts",
    "Fine loamy, Aquic Dystric Eutrochrepts-Coarse loamy, Typic Udifluvents",
    "Fine loamy, Fluventic Eutrochrepts - Coarse loamy, Aquic Udifluvents",
    "Fine loamy, Typic Dystrochrepts - Coarse loamy, Lithic Dystrochrepts",
    "Fine loamy, Typic Paleudalfs - Coarse loamy ,Umbric Dystrochrepts",
    "Fine loamy, Typic Paleudalfs - Fine- loamy, Typic Dystrochrepts",
    "Fine loamy,Ruptic Alfic Eutrochrepts- Fine,Fluventic Dystrochrept",
    "Fine Silty, Typic Haplaquepts - Coarse loamy, Mollic Udifluvents",
    "Fine silty, Aeric Fluvaquents - Coarse loamy, Aeric Haplaquepts",
    "Fine silty, Aeric Haplaquepts - Coarse loamy,Dystric Fluventic Eutrochrepts",
    "Fine- loamy, Typic Dystrochrepts - Clayey, Typic Hapludalf",
    "Fine- loamy, Typic Dystrochrepts - Fine silty, Typic Haplaquepts",
    "Fine- loamy, Typic Dystrochrepts - Fine, Typic Haplaquepts",
    "Fine- loamy, Umbric Dystrochrepts - Clayey, Typic Hapludalf",
    "Fine- loamy, Umbric Dystrochrepts - Fine- loamy, Typic Udorthents",
    "Fine- Silty, Typic Haplaquepts - Fine loamy, Aquic Udifluvents",
    "Fine- Silty, Typic Udifluvents - Typic Psammaquents",
    "Fine-loamy,Dystric Eutrochrepts-Coarse-silty,Umbric Dystrochrepts",
    "Fine-loamy,Mollic Hapludalfs-Fine Typic Hapludalfs",
    "Fine-loamy,Mollic Hapludalfs-Fine Typpic Hapludalfs",
    "Fine-loamy,Typic Haplaquepts-Fine,Aeric Fluvaquents",
    "Fine-loamy,Typic Udifluvents-Coarse-silty,Dystric Eitrochrepts",
    "Fine-Mollic Hapludalfs-Fine Dystric Eutrochrepts",
    "Fine-silty Aeric Haplaquents-Coarse loamy, Aeric Haplaquents",
    "Fine-silty,Typic Fluvaquents-Fine Aeric Fluvaquents",
    "Fine-Silty,Umbric Dystrochrepts-Fine Typic Haplohumults",
    "Fine, Typic Udifluvents - Coarse loamy, Dystric Eutrochrepts",
    "Fine, Aeric Haplaquepts-Fine loamy, Typic Haplaquepts",
    "Fine, Aquic Dystric Eutrochrepts-Fine Silty, Dystric Eutrochrepts",
    "Fine, Dystric Eutrochrepts-Fine, Mollic Hapludalf",
    "Fine, Typic Dystrochrepts-Coarse-loamy,Ruptic Ultic Dystrochrepts",
    "Fine, Typic Hapludalf-Fine, Ultic Hapludalf",
    "Fine, Typic Hapludalf-Loamy skeletal, Umbric Dystrochrepts",
    "Fine, Typic Kandihumults-Fine-loamy,Typic Dystrochrepts",
    "Fine, Typic Kandihumults-Fine,Dystric Dystrochrepts",
    "Fine, Typic Kandihumults-Loamy-skeletal,Umbric Dystrochrepts",
    "Fine, Typic Kanhapludalfs - Fine loamy, Umbric Dystrochrepts",
    "Fine, Umbric Dystrochrepts-Fine-loamy Typic Udorthents",
    "Fine,Aeric Haplaquepts-Fine silty, Aeric Haplaquepts",
    "Fine,Aquic Dystric Eutrochrepts-Fine Fluvaquentic Dystrochrepts",
    "Fine,Ruptic Ultic Dystrochrepts -Loamy-skeletal, Typic Udorthents",
    "Fine,Typic Dystrochrepts-Loamy skeletal,Umbric Dystrochrepts",
    "Fine,Typic Haplaquepts-Fine-loamy,Aeric Haplaqepts",
    "Fine,Typic Kandihumults- Fine-loamy,Typic Dystrochrepts",
    "Fine,Typic Kandihumults- Fine-loamy,Typic Haplumbrepts-Typic Haplumbrepts",
    "Fine,Typic Kandihumults-Fine Dystric Eutrochrepts",
    "Fine,Typic Paleudults-Fine,Dystric Eutrochrepts",
    "loamy-skeletal, Typic-Udorthents- Coarse loamy,Entic Haplumbrepts",
    "Marshy land-Miscellaneous",
    "Sandy, Typic udifluvents-Coarse-loamy -Aquic Udifluvents",
    "Sandy,Typic Udifluvents-Typic Udipsamments",
    "Typic Udipsamments - Coarse loamy, Aeric Fluvaquents",
  ];
  const colors = generateColorPalette(soilTypes.length);
  const colorMap = soilTypes.reduce((map, type, index) => {
    map[type] = colors[index];
    return map;
  }, {});

  // Style function for GeoJSON
  const style = (feature) => {
    const soilType = feature.properties.SOIL_TYPE || "Unknown";
    return {
      fillColor: colorMap[soilType] ||  "#D3D3D3",
      weight: selectedSoilType && soilType !== selectedSoilType ? 1 : 3,
      opacity: selectedSoilType && soilType !== selectedSoilType ? 0.3 : 1,
      color: selectedSoilType && soilType === selectedSoilType ? "#4B5EAA" : "#D3D3D3",
      fillOpacity: selectedSoilType && soilType !== selectedSoilType ? 0.2 : 0.7,
    };
  };

  // Add popups for soil type information
  const onEachFeature = (feature, layer) => {
    if (feature.properties) {
      const soilType = feature.properties.SOIL_TYPE || "Unknown";
      const district = feature.properties.DIST_NAME || "N/A";
      layer.bindPopup(
        `<div style="background-color: #F5F5F5; padding: 10px; border-radius: 8px; color: #4B5EAA; font-family: Arial, sans-serif;">
          <h3 style="margin: 0 0 8px; font-size: 16px;">${district}</h3>
          <p style="margin: 4px 0;"><strong>Soil Type:</strong> ${soilType}</p>
        </div>`
      );
      layer.on("click", () => {
        setSelectedSoilType(soilType);
      });
    }
  };

  if (!geoData) {
    return <div style={{ color: "#4B5EAA", textAlign: "center", padding: "20px" }}>Loading...</div>;
  }

  return (
    <div style={{ height: "800px", width: "100%" }}>
      <MapContainer
        center={[26.002, 92.9376]}
        zoom={7}
        style={{ height: "800px", width: "100%", backgroundColor: "#FFFFFF", border: "1px solid #D3D3D3" }}
      >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="OpenStreetMap">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="© OpenStreetMap contributors"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Google Maps (Streets)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="© Google Maps contributors"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Google Maps (Satellite)">
            <TileLayer
              url="http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
              subdomains={["mt0", "mt1", "mt2", "mt3"]}
              attribution="© Google Maps contributors"
            />
          </LayersControl.BaseLayer>
        </LayersControl>

        {geoData.features &&
          geoData.features.map((feature, index) => (
            <GeoJSON key={index} data={feature} style={style} onEachFeature={onEachFeature} />
          ))}

        <AddMarkerOnClick />
        <SoilLegend geoData={geoData} onSelectSoilType={setSelectedSoilType} selectedSoilType={selectedSoilType} />
      </MapContainer>
    </div>
  );
};

export default Map;