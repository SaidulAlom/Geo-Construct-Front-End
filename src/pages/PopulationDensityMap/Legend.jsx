import { useEffect } from "react";
import L from "leaflet";
import { useMap } from "react-leaflet";

const Legend = () => {
    const map = useMap();

  useEffect(() => {
    const legend = L.control({ position: "topright" });

    legend.onAdd = function () {
      const div = L.DomUtil.create("div", "info legend");
      const grades = [0, 50, 100, 200, 500];
      const colors = ["#FFEDA0", "#FC4E2A", "#E31A1C", "#BD0026", "#800026"];

      // Create legend content
      for (let i = 0; i < grades.length; i++) {
        div.innerHTML +=
          `<i style="background:${colors[i]}"></i> ` +
          `${grades[i]}${grades[i + 1] ? "&ndash;" + grades[i + 1] : "+"}<br>`;
      }
      return div;
    };

    legend.addTo(map); // Add the legend to the map

  // Cleanup on component unmount
  return () => {
    legend.remove();
  };
}, [map]);

return null; // This component only manipulates the map and doesn't render anything itself
};

export default Legend;
