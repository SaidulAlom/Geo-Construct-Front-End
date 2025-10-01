import React, { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  Tooltip,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import Legend from './Legend';
import './legend.css';

const PopulationDensityMap = () => {
  const [geoData, setGeoData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/population');
        setGeoData(response.data);
        // Debug: Log district count and names
        if (response.data?.features) {
          console.log('Number of districts:', response.data.features.length);
          console.log('District names:', response.data.features.map(f => f.properties?.District).filter(Boolean));
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const style = (feature) => {
    const density = feature.properties?.Density || 0;
    const fillColor =
      density > 500 ? '#800026' :
      density > 200 ? '#BD0026' :
      density > 100 ? '#E31A1C' :
      density > 50  ? '#FC4E2A' :
                     '#FFEDA0';

    return {
      fillColor,
      weight: 2,
      opacity: 1,
      color: '#31363F',
      fillOpacity: 0.7,
    };
  };

  const onEachFeature = (feature, layer) => {
    if (feature.properties) {
      const { District, Population, Sex_ratio, Literacy_rate, Density, Dist_Code, Area } = feature.properties;

      const popupContent = `
        <div style="font-family: Arial, sans-serif; color: #31363F;">
          <h3 style="margin: 0 0 8px; font-size: 16px; color: #222831;">${District}</h3>
          <p style="margin: 4px 0;"><strong>Population:</strong> ${Population}</p>
          <p style="margin: 4px 0;"><strong>Sex Ratio:</strong> ${Sex_ratio}</p>
          <p style="margin: 4px 0;"><strong>Literacy Rate:</strong> ${Literacy_rate}%</p>
          <p style="margin: 4px 0;"><strong>Population Density:</strong> ${Density} people/sq.km</p>
          <p style="margin: 4px 0;"><strong>District Code:</strong> ${Dist_Code}</p>
          <p style="margin: 4px 0;"><strong>Area:</strong> ${Area} sq.km</p>
        </div>
      `;
      layer.bindPopup(popupContent);

      layer.bindTooltip(
        `<strong>${District}</strong><br/>Density: ${Density} people/sq.km`,
        { sticky: true, className: 'tooltip-custom' }
      );

      layer.on({
        mouseover: (e) => {
          e.target.setStyle({
            weight: 4,
            color: '#76ABAE',
            fillOpacity: 0.9,
          });
        },
        mouseout: (e) => {
          e.target.setStyle(style(feature));
        },
      });
    }
  };

  if (!geoData) {
    return (
      <div className="flex items-center py-20 justify-center h-screen" style={{ backgroundColor: '#EEEEEE' }}>
        <div className="text-xl font-semibold" style={{ color: '#31363F' }}>
          Loading Map Data...
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col py-16 h-screen" style={{ backgroundColor: '#EEEEEE' }}>
      <header style={{ backgroundColor: '#222831', color: '#EEEEEE' }} className="p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold md:text-3xl">Assam Population Density Map</h1>
        </div>
      </header>
      <main className="flex-1 relative">
        <MapContainer
          zoom={7}
          minZoom={6}
          maxZoom={15}
          center={[26.2006, 92.9376]}
          style={{ height: '100%', width: '100%' }}
          className="z-0 shadow-md"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />
          <GeoJSON data={geoData} style={style} onEachFeature={onEachFeature} />
          <Legend />
        </MapContainer>
      </main>
      
    </div>
  );
};

export default PopulationDensityMap;