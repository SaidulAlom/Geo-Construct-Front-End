import { useEffect } from 'react';
import L from 'leaflet';
import { useMap } from 'react-leaflet';

const SoilLegend = ({ geoData, onSelectSoilType, selectedSoilType }) => {
  const map = useMap();

  useEffect(() => {
    if (!geoData || !geoData.features) return;

    const legend = L.control({ position: 'topright' });

    legend.onAdd = function () {
      const div = L.DomUtil.create('div', 'info legend bg-white p-3 rounded-lg shadow-lg max-h-80 overflow-y-auto');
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

      const baseColors = [
        '#e41a1c', '#377eb8', '#4daf4a', '#984ea3', '#ff7f00',
        '#ffff33', '#a65628', '#f781bf', '#999999', '#66c2a5',
        '#fc8d62', '#8da0cb',
      ];
      const colors = [];
      for (let i = 0; i < soilTypes.length; i++) {
        colors.push(baseColors[i % baseColors.length]);
      }

      const colorMap = soilTypes.reduce((map, type, idx) => {
        map[type] = colors[idx];
        return map;
      }, {});

      div.innerHTML = `<h4 class="mb-2 text-sm font-semibold text-gray-800">Soil Types</h4>`;

      soilTypes.forEach((type) => {
        const isSelected = selectedSoilType === type;
        const item = document.createElement('div');
        item.className = `flex items-center cursor-pointer p-2 rounded-md transition-colors duration-200 ${
          isSelected ? 'bg-[#76ABAE]/20' : 'hover:bg-[#76ABAE]/10'
        }`;
        item.onclick = () => {
          onSelectSoilType(type === selectedSoilType ? null : type);
        };

        const colorBox = document.createElement('i');
        colorBox.style.backgroundColor = colorMap[type];
        colorBox.className = 'w-5 h-5 rounded-sm mr-2 flex-shrink-0 opacity-85';

        const label = document.createElement('span');
        label.textContent = type;
        label.className = 'flex-1 text-gray-800 text-sm';

        item.appendChild(colorBox);
        item.appendChild(label);
        div.appendChild(item);
      });

      return div;
    };

    legend.addTo(map);

    return () => {
      legend.remove();
    };
  }, [map, geoData, onSelectSoilType, selectedSoilType]);

  return null;
};

export default SoilLegend;