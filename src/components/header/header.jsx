import { useState, useEffect } from "react";
import Logo from "../../assets/Construct.svg";

const districts = [
  "Baksa",
  "Barpeta",
  "Biswanath",
  "Bongaigaon",
  "Cachar",
  "Charaideo",
  "Chirang",
  "Darrang",
  "Dhemaji",
  "Dhubri",
  "Dibrugarh",
  "Dima_Hasao",
  "Goalpara",
  "Golaghat",
  "Hailakandi",
  "Hojai",
  "Jorhat",
  "Kamrup_Metro",
  "Kamrup_Rural",
  "Karbi_Anglong",
  "Karimganj",
  "Kokrajhar",
  "Lakhimpur",
  "Majuli",
  "Marigaon",
  "Nagaon",
  "Nalbari",
  "Sibsagar",
  "Sonitpur",
  "South_Salmara_Mancachar",
  "Tinsukia",
  "Udalguri",
  "West_Karbi_Anglong",
];

const Header = () => {
  const [query, setQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  // Load search history from local storage
  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("searchHistory")) || [];
    setSearchHistory(savedHistory);
  }, []);

  // Handle scroll for header shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = () => {
    const formattedDistrict = query.trim().toLowerCase();
    if (districts.some((d) => d.toLowerCase() === formattedDistrict)) {
      const newHistory = [
        formattedDistrict,
        ...searchHistory.filter((d) => d !== formattedDistrict),
      ].slice(0, 5);
      setSearchHistory(newHistory);
      localStorage.setItem("searchHistory", JSON.stringify(newHistory));
      window.open(`/${formattedDistrict}`, "_blank");
    } else {
      alert("District not found!");
    }
    setIsSearchExpanded(false);
  };

  const clearHistory = () => {
    localStorage.removeItem("searchHistory");
    setSearchHistory([]);
    setIsHistoryOpen(false);
  };

  const toggleHistory = () => {
    setIsHistoryOpen(!isHistoryOpen);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isMenuOpen) setIsSearchExpanded(false);
  };

  const toggleSearch = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (isSearchExpanded) setIsHistoryOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#1A202C] shadow-xl" : "bg-[#1A202C]/95 backdrop-blur-md"
      }`}
    >
      <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
        {/* Logo */}
        <a href="/" className="flex items-center space-x-3 z-50">
          <img src={Logo} alt="GEO-CONSTRUCT Logo" className="h-10 w-10 object-contain" />
          <span className="text-lg font-semibold text-white tracking-tight">
            GEO-CONSTRUCT
          </span>
        </a>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex absolute left-1/2 transform -translate-x-1/2">
          <ul className="flex space-x-8">
            {["Home", "Services", "About Us", "Get Started"].map((item, index) => (
              <li key={index} className="group relative">
                <a
                  href={item === "Home" ? "/" : item === "Get Started" ? "/action" : `/${item.toLowerCase().replace(" ", "-")}`}
                  className="text-white text-sm font-medium hover:text-[#63B3ED] transition-colors duration-200"
                >
                  {item}
                </a>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#63B3ED] group-hover:w-full transition-all duration-300"></span>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Side - Search and Menu */}
        <div className="flex items-center space-x-4">
          {/* Search Icon - Mobile */}
          <button
            className="md:hidden text-white focus:outline-none z-50"
            onClick={toggleSearch}
            aria-label="Toggle Search"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Expanded Search - Mobile */}
          {isSearchExpanded && (
            <div className="absolute top-16 left-0 right-0 bg-[#1A202C] p-4 shadow-lg md:hidden z-40">
              <div className="relative flex flex-col space-y-3">
                <input
                  type="text"
                  placeholder="Search District..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  list="districts"
                  className="p-2 bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#63B3ED] w-full text-sm"
                />
                <datalist id="districts">
                  {districts.map((district) => (
                    <option key={district} value={district} />
                  ))}
                </datalist>
                <div className="flex space-x-3">
                  <button
                    onClick={handleSearch}
                    className="px-4 py-2 bg-[#63B3ED] text-white rounded-md hover:bg-[#4299E1] transition text-sm font-medium"
                  >
                    Search
                  </button>
                  {searchHistory.length > 0 && (
                    <button
                      onClick={toggleHistory}
                      className="px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-[#63B3ED] transition text-sm font-medium"
                    >
                      History
                    </button>
                  )}
                </div>
                {isHistoryOpen && searchHistory.length > 0 && (
                  <div className="mt-3 p-3 bg-white rounded-md shadow-md">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-sm font-semibold text-gray-900">
                        Recent Searches
                      </h3>
                      <button
                        onClick={clearHistory}
                        className="text-xs text-[#63B3ED] hover:text-[#4299E1] transition"
                      >
                        Clear
                      </button>
                    </div>
                    <ul className="space-y-2">
                      {searchHistory.map((district, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            window.open(`/${district}`, "_blank");
                            setIsHistoryOpen(false);
                          }}
                          className="p-2 bg-gray-100 text-gray-900 rounded-md cursor-pointer hover:bg-[#63B3ED] hover:text-white transition text-sm"
                        >
                          {district.charAt(0).toUpperCase() + district.slice(1)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Hamburger Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none z-50"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>

          {/* Mobile Menu */}
          <nav
            className={`${
              isMenuOpen ? "flex" : "hidden"
            } md:hidden flex-col fixed top-16 left-0 right-0 bg-[#1A202C] p-6 shadow-lg transition-all duration-300 z-40`}
          >
            <ul className="flex flex-col space-y-4">
              {["Home", "Services", "About Us", "Get Started"].map((item, index) => (
                <li key={index}>
                  <a
                    href={item === "Home" ? "/" : item === "Get Started" ? "/action" : `/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-white text-base font-medium hover:text-[#63B3ED] transition-colors"
                    onClick={toggleMenu}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Search and History - Desktop */}
          <div className="hidden md:flex items-center space-x-3 relative">
            <input
              type="text"
              placeholder="Search District..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              list="districts"
              className="p-2 bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#63B3ED] w-48 text-sm"
            />
            <datalist id="districts">
              {districts.map((district) => (
                <option key={district} value={district} />
              ))}
            </datalist>
            <button
              onClick={handleSearch}
              className="px-4 py-2 bg-[#63B3ED] text-white rounded-md hover:bg-[#4299E1] transition text-sm font-medium"
            >
              Search
            </button>
            {searchHistory.length > 0 && (
              <button
                onClick={toggleHistory}
                className="px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-[#63B3ED] transition text-sm font-medium"
              >
                History
              </button>
            )}
            {isHistoryOpen && searchHistory.length > 0 && (
              <div className="absolute top-full right-0 mt-3 w-64 p-4 bg-white rounded-md shadow-lg z-10">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-base font-semibold text-gray-900">
                    Recent Searches
                  </h3>
                  <button
                    onClick={clearHistory}
                    className="text-sm text-[#63B3ED] hover:text-[#4299E1] transition"
                  >
                    Clear
                  </button>
                </div>
                <ul className="space-y-2">
                  {searchHistory.map((district, index) => (
                    <li
                      key={index}
                      onClick={() => {
                        window.open(`/${district}`, "_blank");
                        setIsHistoryOpen(false);
                      }}
                      className="p-2 bg-gray-100 text-gray-900 rounded-md cursor-pointer hover:bg-[#63B3ED] hover:text-white transition text-sm"
                    >
                      {district.charAt(0).toUpperCase() + district.slice(1)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;