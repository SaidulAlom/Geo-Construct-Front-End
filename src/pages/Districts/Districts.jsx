import React, { useState, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  useMap,
  FeatureGroup,
} from 'react-leaflet';
import { EditControl } from 'react-leaflet-draw';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';
import axios from 'axios';

const DistrictSearch = ({ geoData, setHighlightedDistrict }) => {
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const districtNames = geoData?.districts?.features
    ? [...new Set(geoData.districts.features.map((feature) => feature.properties.District))].sort()
    : [];

  const handleSelect = (e) => {
    const districtName = e.target.value;
    setSelectedDistrict(districtName);

    if (!geoData.districts || !geoData.districts.features) return;

    const foundDistrict = geoData.districts.features.find(
      (feature) => feature.properties.District === districtName
    );

    setHighlightedDistrict(foundDistrict || null);
  };

  return (
    <div className="absolute top-4 left-4 z-10 bg-light rounded-lg shadow-lg p-4 w-64 md:w-80">
      <select
        value={selectedDistrict}
        onChange={handleSelect}
        className="w-full p-2 border border-secondary rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-secondary bg-white"
      >
        <option value="" disabled>
          Select a district...
        </option>
        {districtNames.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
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

const Map = () => {
  const [geoData, setGeoData] = useState({});
  const [activeLayers, setActiveLayers] = useState({
    districts: true,
    hospitals: true,
    railways: false,
    soil: false,
  });
  const [highlightedDistrict, setHighlightedDistrict] = useState(null);
  const [shapes, setShapes] = useState([]);
  const [activeTool, setActiveTool] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const districts = await axios.get('http://localhost:5000/api/districts');
        const hospitals = await axios.get('http://localhost:5000/api/hospitals');
        const railways = await axios.get('http://localhost:5000/api/railways');
        const soil = await axios.get('http://localhost:5000/api/soil');

        setGeoData({
          districts: districts.data,
          hospitals: hospitals.data,
          railways: railways.data,
          soil: soil.data,
        });

        // Debug: Log district count and names
        if (districts.data?.features) {
          console.log('Number of districts:', districts.data.features.length);
          console.log('District names:', districts.data.features.map(f => f.properties?.District).filter(Boolean));
        }
      } catch (error) {
        console.error('Error fetching geoData:', error);
      }
    };
    fetchData();
  }, []);

  const toggleLayer = (layerName) => {
    setActiveLayers((prev) => ({
      ...prev,
      [layerName]: !prev[layerName],
    }));
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const jsonData = JSON.parse(reader.result);
          const layerName = file.name.split('.')[0];
          setGeoData((prev) => ({
            ...prev,
            [layerName]: jsonData,
          }));
          setActiveLayers((prev) => ({
            ...prev,
            [layerName]: true,
          }));
        } catch (error) {
          console.error('Error parsing uploaded file:', error);
          alert('Invalid GeoJSON file. Please upload a valid .json or .geojson file.');
        }
      };
      reader.readAsText(file);
    }
  };

  const removeLayer = (layerName) => {
    setGeoData((prev) => {
      const updatedGeoData = { ...prev };
      delete updatedGeoData[layerName];
      return updatedGeoData;
    });
    setActiveLayers((prev) => {
      const updatedActiveLayers = { ...prev };
      delete updatedActiveLayers[layerName];
      return updatedActiveLayers;
    });
  };

  const handleCreated = (e) => {
    const { layerType, layer } = e;
    let shape = null;

    if (layerType === 'polyline') {
      shape = { type: 'polyline', coordinates: layer.getLatLngs() };
    } else if (layerType === 'polygon') {
      shape = { type: 'polygon', coordinates: layer.getLatLngs() };
    } else if (layerType === 'circle') {
      shape = { type: 'circle', center: layer.getLatLng(), radius: layer.getRadius() };
    } else if (layerType === 'marker') {
      shape = { type: 'marker', position: layer.getLatLng() };
    }

    if (shape) {
      setShapes((prevShapes) => [...prevShapes, shape]);
    }
  };

  const handleEdited = (e) => {
    const layers = e.layers;
    const updatedShapes = [...shapes];

    layers.eachLayer((layer) => {
      const index = shapes.findIndex((shape) => {
        if (shape.type === 'marker') {
          return shape.position.equals(layer.getLatLng());
        } else if (shape.type === 'circle') {
          return shape.center.equals(layer.getLatLng()) && shape.radius === layer.getRadius();
        } else {
          return JSON.stringify(shape.coordinates) === JSON.stringify(layer.getLatLngs());
        }
      });

      if (index !== -1) {
        if (layer instanceof L.Polyline) {
          updatedShapes[index] = {
            type: layer instanceof L.Polygon ? 'polygon' : 'polyline',
            coordinates: layer.getLatLngs(),
          };
        } else if (layer instanceof L.Circle) {
          updatedShapes[index] = {
            type: 'circle',
            center: layer.getLatLng(),
            radius: layer.getRadius(),
          };
        } else if (layer instanceof L.Marker) {
          updatedShapes[index] = {
            type: 'marker',
            position: layer.getLatLng(),
          };
        }
      }
    });

    setShapes(updatedShapes);
  };

  const handleDeleted = (e) => {
    const layers = e.layers;
    const remainingShapes = shapes.filter((shape) => {
      let shouldKeep = true;

      layers.eachLayer((layer) => {
        if (shape.type === 'marker' && shape.position.equals(layer.getLatLng())) {
          shouldKeep = false;
        } else if (
          shape.type === 'circle' &&
          shape.center.equals(layer.getLatLng()) &&
          shape.radius === layer.getRadius()
        ) {
          shouldKeep = false;
        } else if (
          (shape.type === 'polygon' || shape.type === 'polyline') &&
          JSON.stringify(shape.coordinates) === JSON.stringify(layer.getLatLngs())
        ) {
          shouldKeep = false;
        }
      });

      return shouldKeep;
    });

    setShapes(remainingShapes);
  };

  const getLayerStyle = (feature, layerName) => {
    if (layerName === 'districts' && highlightedDistrict && feature === highlightedDistrict) {
      return {
        color: '#76ABAE',
        weight: 5,
        fillColor: '#76ABAE',
        fillOpacity: 0.5,
      };
    }
    const styles = {
      districts: {
        color: '#31363F',
        weight: 2,
        fillColor: '#D1E8FF',
        fillOpacity: 0.3,
      },
      hospitals: {
        color: '#31363F',
        weight: 2,
        fillColor: '#76ABAE',
        fillOpacity: 0.4,
      },
      railways: {
        color: '#31363F',
        weight: 3,
        fillColor: '#222831',
        fillOpacity: 0.4,
      },
      soil: {
        color: '#31363F',
        weight: 2,
        fillColor: '#EEEEEE',
        fillOpacity: 0.3,
      },
    };
    return styles[layerName] || {
      color: '#76ABAE',
      weight: 2,
      fillColor: '#D1E8FF',
      fillOpacity: 0.3,
    };
  };

  const onEachFeature = (feature, layer, layerName) => {
    layer.on({
      mouseover: (e) => {
        const layer = e.target;
        layer.setStyle({
          weight: 4,
          color: '#76ABAE',
          fillOpacity: 0.7,
        });
      },
      mouseout: (e) => {
        const layer = e.target;
        layer.setStyle(getLayerStyle(feature, layerName));
      },
      click: () => {
        if (layerName === 'districts') {
          setHighlightedDistrict(feature);
        } else {
          const popupContent = `
            <div class="font-sans text-secondary">
              <h4 class="mb-2 text-primary">${feature.properties.District || feature.properties.NAME || 'Unknown'}</h4>
              <pre class="text-xs">${JSON.stringify(feature.properties, null, 2)}</pre>
            </div>
          `;
          layer.bindPopup(popupContent);
        }
      },
    });

    if (feature.properties) {
      const name = layerName === 'districts' ? feature.properties.District : feature.properties.NAME;
      layer.bindTooltip(name || 'Unknown', { sticky: true, className: 'tooltip-custom' });
    }
  };

  const renderGeoJSONLayer = (data, name) => (
    <GeoJSON
      key={name}
      data={data}
      style={(feature) => getLayerStyle(feature, name)}
      onEachFeature={(feature, layer) => onEachFeature(feature, layer, name)}
    />
  );

  return (
    <div className="flex flex-col h-screen py-16 ">
      <header className=" bg-gray-700 text-light p-4 sm:p-6 shadow-lg">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl sm:text-2xl font-bold md:text-3xl tracking-tight">
              Assam Interactive Map
            </h1>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <button
              className={`px-3 py-1.5 sm:px-4 bg-white sm:py-2 rounded-md text-sm font-medium transition-colors duration-200 ${activeTool === 'search'
                  ? 'bg-accent text-primary'
                  : 'bg-secondary text-light hover:bg-accent hover:text-primary'
                }`}
              onClick={() => setActiveTool(activeTool === 'search' ? null : 'search')}
            >
              Search Districts
            </button>
            <button
              className={`px-3 py-1.5 sm:px-4 bg-white sm:py-2 rounded-md text-sm font-medium transition-colors duration-200 ${activeTool === 'draw'
                  ? 'bg-accent text-primary'
                  : 'bg-secondary text-light hover:bg-accent hover:text-primary'
                }`}
              onClick={() => setActiveTool(activeTool === 'draw' ? null : 'draw')}
            >
              Drawing Tools
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1 relative">
        {activeTool === 'search' && geoData.districts && (
          <DistrictSearch geoData={geoData} setHighlightedDistrict={setHighlightedDistrict} />
        )}
        <div className="absolute bottom-4 right-4 z-10 bg-primary text-light bg-white rounded-lg shadow-lg p-4 w-full max-w-xs sm:w-64 md:w-80">
          <h3 className="text-lg font-semibold">Layers</h3>
          <div className="mt-2 space-y-4">
            {Object.entries(activeLayers).map(([layerName]) => (
              <div key={layerName} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={activeLayers[layerName] || false}
                    onChange={() => toggleLayer(layerName)}
                    className="text-accent focus:ring-accent rounded"
                  />
                  <span className="text-sm capitalize">{layerName}</span>
                </label>
                <button
                  className="px-2 py-1 text-sm rounded-md transition-colors w-full sm:w-auto text-center bg-accent text-primary hover:bg-light hover:text-secondary"
                  onClick={() => removeLayer(layerName)}
                >
                  Delete
                </button>
              </div>
            ))}
            <input
              type="file"
              accept=".json,.geojson"
              onChange={handleFileUpload}
              className="text-sm w-full file:mr-4 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-sm file:bg-accent file:text-primary hover:file:bg-light hover:file:text-secondary"
            />
          </div>
        </div>
        <MapContainer
          zoom={7}
          minZoom={6}
          maxZoom={15}
          center={[26.2006, 92.9376]}
          className="h-full w-full z-0 shadow-md bg-white"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />
          {highlightedDistrict && <ZoomToFeature feature={highlightedDistrict} />}
          {Object.keys(geoData).map(
            (layerName) =>
              activeLayers[layerName] && renderGeoJSONLayer(geoData[layerName], layerName)
          )}
          {activeTool === 'draw' && (
            <FeatureGroup>
              <EditControl
                position="topright"
                onCreated={handleCreated}
                onEdited={handleEdited}
                onDeleted={handleDeleted}
                draw={{
                  polyline: { shapeOptions: { color: '#76ABAE' } },
                  polygon: { shapeOptions: { color: '#76ABAE', fillColor: '#D1E8FF' } },
                  circle: { shapeOptions: { color: '#76ABAE', fillColor: '#D1E8FF' } },
                  marker: true,
                  rectangle: false,
                  circlemarker: false,
                }}
              />
            </FeatureGroup>
          )}
        </MapContainer>
        <div className="absolute bottom-4 left-4 z-10 bg-light rounded-lg shadow-lg p-4 w-full max-w-xs sm:w-64 md:w-80 max-h-60 overflow-y-auto scrollbar-thin scrollbar-track-light scrollbar-thumb-secondary">
          <h3 className="text-lg font-semibold text-secondary">Drawn Shapes ({shapes.length})</h3>
          <ul className="mt-2 space-y-1 text-sm text-secondary">
            {shapes.map((shape, index) => (
              <li key={index}>
                {shape.type.charAt(0).toUpperCase() + shape.type.slice(1)} - LatLng: {JSON.stringify(shape.coordinates || shape.center || shape.position)}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
};

export default Map;