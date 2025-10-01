import React, { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  Tooltip,
  useMap,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import './MapStyles.css';

const DistrictSearch = ({ geoData, setHighlightedDistrict }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (!geoData?.features) {
      alert('Data not loaded yet. Please wait.');
      return;
    }
    const foundDistrict = geoData.features.find((feature) =>
      feature.properties?.Dist_Name?.toLowerCase().includes(
        searchQuery.toLowerCase()
      )
    );

    if (foundDistrict) {
      setHighlightedDistrict(foundDistrict);
    } else {
      alert('No matching district found! Please check the spelling or try another district (e.g., Kamrup, Dibrugarh).');
    }
  };

  return (
    <div className="absolute top-4 left-4 z-[1000] bg-[#EEEEEE] rounded-lg shadow-lg p-4 w-64 md:w-80">
      <div className="flex gap-2">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search districts (e.g., Nagaon, Majuli)"
          className="flex-1 p-2 border border-[#31363F] rounded-md focus:outline-none focus:ring-2 focus:ring-[#76ABAE]"
          style={{ backgroundColor: '#FFFFFF', color: '#31363F' }}
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-[#FF6B6B]"
          style={{ backgroundColor: '#76ABAE', color: '#222831' }}
        >
          Search
        </button>
      </div>
    </div>
  );
};

const ZoomToFeature = ({ feature }) => {
  const map = useMap();

  useEffect(() => {
    if (feature) {
      const bounds = new L.GeoJSON(feature).getBounds();
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [feature, map]);

  return null;
};

const MapWithSearchAndFilter = () => {
  const [geoData, setGeoData] = useState(null);
  const [highlightedDistrict, setHighlightedDistrict] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/districts');
        const data = response.data;
        setGeoData(data);
        // Debug: Log district count and names
        if (data?.features) {
          console.log('Number of districts:', data.features.length);
          console.log('District names:', data.features.map(f => f.properties?.Dist_Name).filter(Boolean));
        }
      } catch (error) {
        console.error('Error fetching geoData:', error);
      }
    };
    fetchData();
  }, []);

  const districtColors = [
    '#FFD1DC', // Pastel pink
    '#D1FFD7', // Pastel green
    '#D1E8FF', // Pastel blue
    '#FFE6B3', // Pastel yellow
    '#E1D1FF', // Pastel purple
    '#FFCCCB', // Light red
    '#C1F0C1', // Light green
    '#ADD8E6', // Light blue
    '#FFDAB9', // Peach
    '#DDA0DD', // Plum
    '#98FB98', // Pale green
    '#B0E0E6', // Powder blue
  ]; // Expanded for 35 districts

  const getStyle = (feature) => {
    const index = geoData?.features ? geoData.features.indexOf(feature) % districtColors.length : 0;
    if (highlightedDistrict && feature === highlightedDistrict) {
      return {
        color: '#76ABAE',
        weight: 5,
        fillColor: '#76ABAE',
        fillOpacity: 0.6,
      };
    }
    return {
      color: '#31363F',
      weight: 2,
      fillColor: districtColors[index],
      fillOpacity: 0.4,
    };
  };

  const onEachFeature = (feature, layer) => {
    layer.on({
      mouseover: (e) => {
        const layer = e.target;
        layer.setStyle({
          weight: 5,
          color: '#76ABAE',
          fillOpacity: 0.7,
        });
      },
      mouseout: (e) => {
        const layer = e.target;
        layer.setStyle(getStyle(feature));
      },
      click: () => {
        setHighlightedDistrict(feature);
      },
    });

    if (feature.properties) {
      layer.bindTooltip(feature.properties.Dist_Name || 'Unknown', {
        sticky: true,
        className: 'tooltip-custom',
      });
    }
  };

  if (!geoData) {
    return (
      <div className="flex items-center justify-center h-screen" style={{ backgroundColor: '#EEEEEE' }}>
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
          <h1 className="text-2xl font-bold md:text-3xl">Assam Districts Explorer</h1>
        </div>
      </header>
      <main className="flex-1 relative">
        <DistrictSearch geoData={geoData} setHighlightedDistrict={setHighlightedDistrict} />
        <MapContainer
          center={[26.2006, 92.9376]}
          zoom={7}
          style={{ height: '100%', width: '100%' }}
          className="z-0 shadow-md"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />
          {highlightedDistrict && <ZoomToFeature feature={highlightedDistrict} />}
          <GeoJSON
            data={geoData}
            style={getStyle}
            onEachFeature={onEachFeature}
          />
        </MapContainer>
      </main>
    </div>
  );
};

export default MapWithSearchAndFilter;