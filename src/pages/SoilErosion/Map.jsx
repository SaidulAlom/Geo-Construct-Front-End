import React, { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  LayersControl,
  GeoJSON,
  useMapEvent,
  Marker,
  Popup,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import { Icon } from 'leaflet';

const AddMarkerOnClick = ({ markers, setMarkers }) => {
  const customIcon = new Icon({
    iconUrl: '/pin.png',
    iconSize: [35, 35],
    iconAnchor: [17, 35],
    popupAnchor: [0, -35],
  });

  useMapEvent('click', (e) => {
    setMarkers((prev) => [...prev, e.latlng]);
  });

  return (
    <>
      {markers.map((position, index) => (
        <Marker key={index} position={position} icon={customIcon}>
          <Popup>
            Coordinates: {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
          </Popup>
        </Marker>
      ))}
    </>
  );
};

const Map = () => {
  const [geoData, setGeoData] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGeoData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/soil_erosion');
        setGeoData(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching geoData:', error);
        setLoading(false);
      }
    };
    fetchGeoData();
  }, []);

  const onEachFeature = (feature, layer) => {
    if (feature.properties) {
      const popupContent = Object.entries(feature.properties)
        .map(([key, value]) => `<strong>${key}:</strong> ${value || 'N/A'}`)
        .join('<br />');
      layer.bindPopup(popupContent);
    }
  };

  const clearMarkers = () => setMarkers([]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen" style={{ backgroundColor: '#EEEEEE' }}>
        <div className="text-xl font-semibold" style={{ color: '#31363F' }}>Loading Map Data...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col py-10 h-screen" style={{ backgroundColor: '#EEEEEE' }}>
      <main className="flex-1">
        <MapContainer
          center={[26.002, 92.9376]}
          zoom={7}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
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
                subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
                attribution="© Google Maps contributors"
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="Google Maps (Satellite)">
              <TileLayer
                url="http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
                subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
                attribution="© Google Maps contributors"
              />
            </LayersControl.BaseLayer>
            {geoData && (
              <LayersControl.Overlay checked name="Soil Erosion Data">
                <GeoJSON data={geoData} onEachFeature={onEachFeature} />
              </LayersControl.Overlay>
            )}
          </LayersControl>
          <AddMarkerOnClick markers={markers} setMarkers={setMarkers} />
        </MapContainer>
      </main>
    </div>
  );
};

export default Map;