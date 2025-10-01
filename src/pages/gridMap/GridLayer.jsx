import React, { useEffect, useState } from "react";
import { Polygon, useMap } from "react-leaflet";
import L from "leaflet";

const GridLayer = () => {
  const map = useMap();
  const [gridCells, setGridCells] = useState([]);
  const minZoomForGrid = 13;

  useEffect(() => {
    // Function to update the grid based on current map bounds
    const updateGrid = () => {

      // Check current zoom level
      const currentZoom = map.getZoom();
      if (currentZoom < minZoomForGrid) {
        // Clear grid if below minimum zoom
        setGridCells([]);
        return;
      }

      // Get current bounds (lat/lng)
      const bounds = map.getBounds();
      // Convert bounds to EPSG:3857 (meters)
      const sw = L.CRS.EPSG3857.project(bounds.getSouthWest());
      const ne = L.CRS.EPSG3857.project(bounds.getNorthEast());

      const gridSize = 1000; // 1 km = 1000 meters

      // Snap the start coordinates to the grid
      const startX = Math.floor(sw.x / gridSize) * gridSize;
      const startY = Math.floor(sw.y / gridSize) * gridSize;
      const endX = Math.ceil(ne.x / gridSize) * gridSize;
      const endY = Math.ceil(ne.y / gridSize) * gridSize;

      const cells = [];

      // Loop over the grid
      for (let x = startX; x < endX; x += gridSize) {
        for (let y = startY; y < endY; y += gridSize) {
          // Define the four corners in projected coordinates
          const p1 = L.point(x, y);
          const p2 = L.point(x + gridSize, y);
          const p3 = L.point(x + gridSize, y + gridSize);
          const p4 = L.point(x, y + gridSize);

          // Convert the corners back to lat/lng
          const latlng1 = L.CRS.EPSG3857.unproject(p1);
          const latlng2 = L.CRS.EPSG3857.unproject(p2);
          const latlng3 = L.CRS.EPSG3857.unproject(p3);
          const latlng4 = L.CRS.EPSG3857.unproject(p4);

          // Create a cell polygon (an array of lat/lng points)
          cells.push([latlng1, latlng2, latlng3, latlng4]);
        }
      }

      setGridCells(cells);
    };

    // Create the grid initially
    updateGrid();

    // Update the grid when the map view changes (e.g., pan or zoom)
    map.on("moveend", updateGrid);

    // Clean up the event listener on unmount
    return () => {
      map.off("moveend", updateGrid);
    };
  }, [map]);

  return (
    <>
      {gridCells.map((cell, index) => (
        <Polygon
          key={index}
          positions={cell}
          color="blue"
          weight={1}
          fillOpacity={0}
        />
      ))}
    </>
  );
};

export default GridLayer;
