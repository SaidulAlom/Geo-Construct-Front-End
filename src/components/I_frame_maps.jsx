import { useState } from "react";

const MapIframe = () => {
  const [activeMap, setActiveMap] = useState("map1");

  const maps = [
    { id: "map1", src: "/exported_map1/index.html", title: "QGIS Map 1" },
    { id: "map2", src: "/exported_map2/index.html", title: "QGIS Map 2" },
    { id: "map3", src: "/exported_map3/index.html", title: "QGIS Map 3" },
    { id: "map4", src: "/exported_map4/index.html", title: "QGIS Map 4" },
    { id: "map5", src: "/exported_map5/index.html", title: "QGIS Map 5" },
    { id: "map6", src: "/exported_map6/index.html", title: "QGIS Map 6" },
  ];

  return (
    <div className="min-h-screen w-full bg-[#222831]">
      {/* Navigation Menu */}
      <div className="fixed pt-20 top-0 left-0 right-0 z-10 bg-[#31363F] border-b border-[#76ABAE] shadow-lg">
        <div className="max-w-7xl mx-auto p-4 flex flex-col sm:flex-row justify-center gap-2">
          {maps.map((map) => (
            <button
              key={map.id}
              onClick={() => setActiveMap(map.id)}
              aria-current={activeMap === map.id ? "page" : undefined}
              className={`px-4 py-2 text-sm sm:text-base rounded-lg transition-all duration-300 transform w-full sm:w-auto ${
                activeMap === map.id
                  ? "bg-[#76ABAE] text-[#222831] scale-105 shadow-md"
                  : "bg-[#31363F] text-[#EEEEEE] hover:bg-[#76ABAE]/50 border border-[#76ABAE]"
              }`}
            >
              {map.title}
            </button>
          ))}
        </div>
      </div>

      {/* Iframe Container */}
      <div className="flex justify-center items-center min-h-screen w-full pt-32 sm:pt-24">
        {maps.map(
          (map) =>
            activeMap === map.id && (
              <iframe
                key={map.id}
                src={map.src}
                className="h-[600px] w-full rounded-lg max-w-5xl border-2 border-[#76ABAE]"
                title={map.title}
                loading="lazy"
              />
            )
        )}
      </div>
    </div>
  );
};

export default MapIframe;
