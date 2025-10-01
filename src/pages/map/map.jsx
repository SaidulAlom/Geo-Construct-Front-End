import React, { useState } from "react";
import Details from "../../components/containers/map_details/details";
import Tools from "../../components/containers/map_tools/tools";
import Types from "../../components/containers/map_types/Types";
import AssamMap from "../../components/containers/map_content/content";

const Map = () => {
  const [mobileView, setMobileView] = useState(null); // null, 'details', 'tools', or 'types'
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleMobileView = (view) => {
    setMobileView(mobileView === view ? null : view);
    setIsDrawerOpen(mobileView !== view || !isDrawerOpen);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setTimeout(() => setMobileView(null), 300); // Wait for animation to complete
  };

  return (
    <div className="bg-[#222831] min-h-screen pt-20">
      {/* Main container with responsive layout */}
      <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Left sidebar - Details (desktop) */}
        <div className="hidden lg:block lg:w-1/4">
          <div className="bg-[#31363F] rounded-lg shadow-lg p-4 h-full border border-[#76ABAE]/20">
            <Details />
          </div>
        </div>

        {/* Center content (map and tools) */}
        <div className="w-full lg:w-2/4 space-y-4">
          {/* Tools bar (desktop) */}
          <div className="hidden lg:block bg-[#31363F] rounded-lg shadow-lg p-4 w-full border border-[#76ABAE]/20">
            <Tools />
          </div>

          {/* Map container */}
          <div className="bg-[#31363F] rounded-lg shadow-lg p-4 min-h-[400px] sm:min-h-[500px] flex-1 overflow-hidden border border-[#76ABAE]/20">
            <AssamMap />
          </div>
        </div>

        {/* Right sidebar - Types (desktop) */}
        <div className="hidden lg:block lg:w-1/4">
          <div className="bg-[#31363F] rounded-lg shadow-lg p-4 h-full border border-[#76ABAE]/20">
            <Types />
          </div>
        </div>

        {/* Mobile bottom navigation bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#31363F] shadow-t-lg rounded-t-lg p-3 z-20 border-t border-[#76ABAE]/30">
          <div className="flex justify-evenly">
            <button
              onClick={() => toggleMobileView("details")}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${mobileView === "details" ? "text-[#76ABAE]" : "text-[#EEEEEE] hover:text-[#76ABAE]"}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-xs mt-1">Details</span>
            </button>
            <button
              onClick={() => toggleMobileView("tools")}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${mobileView === "tools" ? "text-[#76ABAE]" : "text-[#EEEEEE] hover:text-[#76ABAE]"}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-xs mt-1">Tools</span>
            </button>
            <button
              onClick={() => toggleMobileView("types")}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${mobileView === "types" ? "text-[#76ABAE]" : "text-[#EEEEEE] hover:text-[#76ABAE]"}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1m-2 4H5m2 4h12m-2 4H5" />
              </svg>
              <span className="text-xs mt-1">Types</span>
            </button>
          </div>
        </div>

        {/* Mobile drawer for Details/Types/Tools */}
        <div className={`lg:hidden fixed inset-0 z-30 transition-transform duration-300 ease-in-out ${isDrawerOpen ? "translate-y-0" : "translate-y-full"}`}>
          <div className="absolute bottom-0 left-0 right-0 bg-[#31363F] rounded-t-2xl shadow-2xl p-6 h-[85vh] border-t-2 border-[#76ABAE]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-[#EEEEEE]">
                {mobileView === "details" ? "Details" : mobileView === "types" ? "Types" : "Tools"}
              </h3>
              <button
                onClick={closeDrawer}
                className="text-[#EEEEEE] hover:text-[#76ABAE] transition-colors p-2 rounded-full bg-[#222831]"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="h-[calc(100%-4rem)] overflow-y-auto pb-4">
              {mobileView === "details" && <Details />}
              {mobileView === "types" && <Types />}
              {mobileView === "tools" && <Tools />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;