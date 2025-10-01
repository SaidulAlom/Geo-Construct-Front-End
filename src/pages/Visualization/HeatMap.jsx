import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polyline, useMap, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import * as L from "leaflet";
import "leaflet.heat";

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Heatmap Layer Component
const HeatmapLayer = ({ points, intensity }) => {
  const map = useMap();

  useEffect(() => {
    if (!points || points.length === 0) return;

    const heatLayer = L.heatLayer(points, {
      radius: 25 * intensity,
      blur: 15,
      maxZoom: 17,
      gradient: {
        0.2: "#76ABAE",  // Primary teal color
        0.4: "#5D8B90",  // Darker teal
        0.6: "#EEEEEE",  // Light gray
        0.8: "#31363F",  // Dark gray
        1.0: "#222831",  // Darkest gray
      },
    });

    heatLayer.addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points, intensity]);

  return null;
};

// Animated Polyline Component
const AnimatedRoutes = ({ routes, speed }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!routes || routes.length < 2 || !isPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex + 1 < routes.length ? prevIndex + 1 : 0
      );
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [routes, isPlaying, speed]);

  const animatedRoute = routes.slice(0, currentIndex + 1);

  return (
    <>
      <Polyline
        positions={animatedRoute}
        color="#76ABAE"  // Primary teal color
        weight={4}
        opacity={0.9}
        dashArray="12,8"
        smoothFactor={1}
      />
      {currentIndex > 0 && (
        <Marker position={routes[currentIndex]}>
          <Popup>Current position</Popup>
        </Marker>
      )}
    </>
  );
};

// Control Panel Component
const ControlPanel = ({ 
  intensity, 
  setIntensity, 
  speed, 
  setSpeed, 
  isPlaying, 
  setIsPlaying 
}) => {
  return (
    <div className="bg-[#31363F] p-4 rounded-lg shadow-md mb-4 w-full max-w-md">
      <h2 className="text-xl font-semibold mb-3 text-[#EEEEEE]">Animation Controls</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#EEEEEE] mb-1">
            Heat Intensity: {intensity.toFixed(1)}
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={intensity}
            onChange={(e) => setIntensity(parseFloat(e.target.value))}
            className="w-full h-2 bg-[#222831] rounded-lg appearance-none cursor-pointer"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-[#EEEEEE] mb-1">
            Animation Speed: {speed}x
          </label>
          <input
            type="range"
            min="0.5"
            max="5"
            step="0.5"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full h-2 bg-[#222831] rounded-lg appearance-none cursor-pointer"
          />
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-4 py-2 rounded-md font-medium ${isPlaying ? 'bg-[#76ABAE] hover:bg-[#5D8B90]' : 'bg-[#76ABAE] hover:bg-[#5D8B90]'} text-[#222831] transition-colors`}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={() => setIsPlaying(false)}
            className="px-4 py-2 bg-[#EEEEEE] hover:bg-[#DDDDDD] text-[#222831] rounded-md font-medium transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Heatmap + Routes Component
const HeatmapWithRoutes = () => {
  const [heatmapPoints, setHeatmapPoints] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [intensity, setIntensity] = useState(1.0);
  const [speed, setSpeed] = useState(1.0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simulate API call with timeout
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const data = [
          [26.2, 92.93, 0.5],
          [26.5, 93.15, 0.8],
          [26.4, 93.05, 0.6],
          [26.3, 93.2, 0.9],
          [26.6, 92.8, 0.7],
          [26.35, 92.85, 0.4],
          [26.45, 93.0, 0.7],
          [26.55, 93.1, 0.9],
          [26.25, 93.25, 0.6],
          [26.65, 92.95, 0.8],
        ];
        setHeatmapPoints(data);

        const routeData = [
          [26.2, 92.93],
          [26.5, 93.15],
          [26.4, 93.05],
          [26.3, 93.2],
          [26.6, 92.8],
          [26.35, 92.85],
          [26.45, 93.0],
          [26.55, 93.1],
          [26.25, 93.25],
          [26.65, 92.95],
        ];
        setRoutes(routeData);
        
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col items-center justify-start p-4 md:p-6 bg-[#222831] min-h-screen">
      <div className="w-full max-w-7xl">
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold py-20 text-[#76ABAE]">
            Dynamic Heatmap & Route Visualization
          </h1>
          <p className="text-[#EEEEEE] max-w-2xl mx-auto">
            Interactive visualization of activity patterns and movement routes with real-time controls
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-96">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-12 w-12 bg-[#76ABAE] rounded-full mb-4"></div>
              <div className="text-[#76ABAE] font-medium">Loading map data...</div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="w-full lg:w-1/4">
                <ControlPanel
                  intensity={intensity}
                  setIntensity={setIntensity}
                  speed={speed}
                  setSpeed={setSpeed}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                />
                
                <div className="bg-[#31363F] p-4 rounded-lg shadow-md mt-4">
                  <h3 className="font-semibold text-[#EEEEEE] mb-2">About This Visualization</h3>
                  <p className="text-sm text-[#EEEEEE]">
                    This interactive map combines heatmap technology with animated route tracking.
                    Adjust the controls to modify the visualization in real-time.
                  </p>
                </div>
              </div>
              
              <div className="w-full lg:w-3/4">
                <div className="relative rounded-xl overflow-hidden border-2 border-[#31363F] shadow-xl h-[500px] md:h-[600px]">
                  <MapContainer
                    center={[26.4, 93.0]}
                    zoom={8}
                    scrollWheelZoom={true}
                    style={{ height: "100%", width: "100%" }}
                    className="z-0"
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <HeatmapLayer points={heatmapPoints} intensity={intensity} />
                    <AnimatedRoutes routes={routes} speed={speed} isPlaying={isPlaying} />
                  </MapContainer>
                  
                  <div className="absolute bottom-4 left-4 bg-[#31363F] bg-opacity-80 px-3 py-1 rounded-md shadow-sm">
                    <span className="text-xs font-medium text-[#EEEEEE]">
                      {routes.length} points | {heatmapPoints.length} heat sources
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        
        <footer className="mt-8 text-center text-sm text-[#76ABAE]">
          <p>Data visualization powered by <span className="font-semibold">Leaflet.js</span>, <span className="font-semibold">React-Leaflet</span>, and <span className="font-semibold">Tailwind CSS</span></p>
        </footer>
      </div>
    </div>
  );
};

export default HeatmapWithRoutes;