import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/home/home";
import ServicePage from "./pages/servicePage/servicePage";
import About from "./pages/about/about";
import Help from "./pages/help/help";
import Documentation from "./pages/documentation/documentation";
import Map from "./pages/map/map";
import AssamMap from "./pages/assamMap/AssamMap";
import MapIframe from "./components/I_frame_maps";
import AssamMap2 from "./pages/assamMap2/AssamMap2";
import AssamMap3 from "./pages/AssamMap3/AssamMap3";
import AssamMap4 from "./pages/AssamMap4/AssamMap4";
import AssamMap5 from "./pages/AssamMap5/AssamMap5";
import AssamMap6 from "./pages/AssamMap6/AssamMap6";
import Railwaymap from "./pages/RailwayMap/Railwaymap";
import PoliceStationsMap from "./pages/PoliceStations/PoliceStationsMap";
import SoilErosion from "./pages/SoilErosion/SoilErosion";
import HealthCenters from "./pages/HealthCenters/HealthCenters";
import Hospitals from "./pages/Hospitals/Hospitals";
import Districts from "./pages/Districts/Districts";
import ExtendedDynamicLayersMap from "./pages/DynamicLayersMap/DynamicLayersMap";
import MapWithSearchAndFilter from "./pages/DynamicLayersMap/MapWithSearchAndFilter";
import PopulationDensityMap from "./pages/PopulationDensityMap/PopulationDensityMap";
import EditableShapesMap from "./pages/DrawShapesMap/EditableShapesMap";
import OverlayMap from "./pages/Visualization/OverlayMap";
import HeatmapWithRoutes from "./pages/Visualization/HeatMap";
import MainPage from "./pages/PredictionPage/MainPage";
import MyMap from "./pages/gridMap/MyMap";
import Dibrugarh from "./pages/Districts/Dibrugarh";
import Baksa from "./pages/Districts/Baksa";
import Barpeta from "./pages/Districts/Barpeta";
import Biswanath from "./pages/Districts/Biswanath";
import Bongaigaon from "./pages/Districts/Bongaigaon";
import PredictionPage2 from "./pages/PredictionPage/PredictionPage2";
import PredictionPage from "./pages/PredictionPage/PredictionPage";
import PredictionPage3 from "./pages/PredictionPage/PredictionPage3";
import District_selection from "./pages/PredictionPage/District_selection";
import West_karbi_anglong from "./pages/Districts/West_karbi_anglong";
import Udalguri from "./pages/Districts/Udalguri";
// import Tinsukia from "./pages/Districts/Tinsukia";
import TinsukiaTest from "./pages/Districts/TinsukiaTest";
import South_salmara_mancachar from "./pages/Districts/South_salmara_mancachar";
import Sonitpur from "./pages/Districts/Sonitpur";
import Sibsagar from "./pages/Districts/Sibsagar";
import Nalbari from "./pages/Districts/Nalbari";
import Nagaon from "./pages/Districts/Nagaon";
import Marigaon from "./pages/Districts/Marigaon";
import Majuli from "./pages/Districts/Majuli";
import Lakhimpur from "./pages/Districts/Lakhimpur";
import Kokrajhar from "./pages/Districts/Kokrajhar";
import Karimganj from "./pages/Districts/Karimganj";
import Karbi_anglong from "./pages/Districts/Karbi_anglong";
import Kamrup_rural from "./pages/Districts/Kamrup_rural";
import Kamrup_metro from "./pages/Districts/Kamrup_metro";
import Jorhat from "./pages/Districts/Jorhat";
import Hailakandi from "./pages/Districts/Hailakandi";
import Golaghat from "./pages/Districts/Golaghat";
import Goalpara from "./pages/Districts/Goalpara";
import Dima_hasao from "./pages/Districts/Dima_hasao";
import Dhubri from "./pages/Districts/Dhubri";
import Dhemaji from "./pages/Districts/Dhemaji";
import Darrang from "./pages/Districts/Darrang";
import Chirang from "./pages/Districts/Chirang";
import Cachar from "./pages/Districts/Cachar";
import Charaideo from "./pages/Districts/Charaideo";
import Hojai from "./pages/Districts/Hojai";
import Action from "./pages/Action";
import Select_domain from "./pages/Select_domain";
import SoilType from "./pages/SoilType/SoilType";
import ContactUs from "./components/containers/Contact Us/ContactUs";
import Footer from "./components/footer/footer";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/map" element={<Map />} />
          <Route path="/1" element={<AssamMap />} />
          <Route path="/2" element={<MapIframe />} /> 
          <Route path="/3" element={<AssamMap2 />} />
          <Route path="/4" element={<AssamMap3 />} />
          <Route path="/5" element={<AssamMap4 />} /> 
          <Route path="/6" element={<AssamMap5 />} /> 
          <Route path="/7" element={<AssamMap6 />} /> 
          <Route path="/railways" element={<Railwaymap />} /> 
          <Route path="/police_stations" element={<PoliceStationsMap />} /> 
          <Route path="/hospitals" element={<Hospitals />} /> 
          <Route path="/health_centers" element={<HealthCenters />} /> 
          <Route path="/soil_erosion" element={<SoilErosion />} />
          <Route path="/soil_type" element={<SoilType />} />
          <Route path="/districts" element={<Districts />} /> 
          <Route path="/dynamic_map" element={<ExtendedDynamicLayersMap />} /> 
          <Route path="/dynamic_map2" element={<MapWithSearchAndFilter />} /> 
          <Route path="/dynamic_map3" element={<MapWithSearchAndFilter />} /> 
          <Route path="/population" element={<PopulationDensityMap />} /> 
          <Route path="/shape2" element={<EditableShapesMap />} /> 
          <Route path="/visual" element={<OverlayMap />} />
          <Route path="/heatmap" element={<HeatmapWithRoutes />} />
          <Route path="/grids" element={<MyMap />} />
          <Route path="/predict" element={<MainPage />} /> 
          <Route path="/prediction1" element={<PredictionPage />} />
          <Route path="/prediction2" element={<PredictionPage2 />} />
          <Route path="/prediction3" element={<PredictionPage3 />} /> 
          <Route path="/select_domain" element={<Select_domain />} /> 
          <Route path="/select_district" element={<District_selection />} /> 
          <Route path="/baksa" element={<Baksa />} /> 
          <Route path="/barpeta" element={<Barpeta />} /> 
          <Route path="/biswanath" element={<Biswanath />} /> 
          <Route path="/bongaigaon" element={<Bongaigaon />} /> 
          <Route path="/cachar" element={<Cachar />} /> 
          <Route path="/charaideo" element={<Charaideo />} /> 
          <Route path="/chirang" element={<Chirang />} /> 
          <Route path="/darrang" element={<Darrang />} /> 
          <Route path="/dhemaji" element={<Dhemaji />} /> 
          <Route path="/dhubri" element={<Dhubri />} /> 
          <Route path="/dibrugarh" element={<Dibrugarh />} /> 
          <Route path="/dima_hasao" element={<Dima_hasao />} /> 
          <Route path="/goalpara" element={<Goalpara />} /> 
          <Route path="/golaghat" element={<Golaghat />} /> 
          <Route path="/hailakandi" element={<Hailakandi />} /> 
          <Route path="/hojai" element={<Hojai />} /> 
          <Route path="/jorhat" element={<Jorhat />} /> 
          <Route path="/kamrup_metro" element={<Kamrup_metro />} /> 
          <Route path="/kamrup_rural" element={<Kamrup_rural />} /> 
          <Route path="/karbi_anglong" element={<Karbi_anglong />} /> 
          <Route path="/karimganj" element={<Karimganj />} /> 
          <Route path="/kokrajhar" element={<Kokrajhar />} /> 
          <Route path="/lakhimpur" element={<Lakhimpur />} /> 
          <Route path="/majuli" element={<Majuli />} /> 
          <Route path="/marigaon" element={<Marigaon />} /> 
          <Route path="/nagaon" element={<Nagaon />} /> 
          <Route path="/nalbari" element={<Nalbari />} /> 
          <Route path="/sibsagar" element={<Sibsagar />} /> 
          <Route path="/sonitpur" element={<Sonitpur />} /> 
          <Route path="/south_salmara_mancachar" element={<South_salmara_mancachar />} /> 
          <Route path="/tinsukia" element={<TinsukiaTest />} /> 
          <Route path="/udalguri" element={<Udalguri />} /> 
          <Route path="/west_karbi_anglong" element={<West_karbi_anglong />} /> 
          <Route path="/action" element={<Action />} /> 
          <Route path="/contact" element={<ContactUs />} /> {/* imp */}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
