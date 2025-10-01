import React from 'react';

const Documentation = () => {
  const sections = [
    {
      title: "Getting Started",
      content: "Learn how to navigate and use our construction suitability prediction tool effectively.",
      items: [
        "Select your district from the navigation menu",
        "Explore the map interface and available layers",
        "Click on grid areas to view detailed information"
      ]
    },
    {
      title: "Understanding Scores",
      content: "Interpretation of construction suitability predictions:",
      items: [
        "High Suitability (77-96): Optimal construction conditions",
        "Medium Suitability (56-76): Good with minor considerations",
        "Low Suitability (35-55): Requires significant evaluation"
      ]
    },
    {
      title: "Data Sources",
      content: "Our analysis incorporates multiple data points:",
      items: [
        "Geological survey data",
        "Infrastructure accessibility metrics",
        "Population density statistics",
        "Environmental impact assessments"
      ]
    },
    {
      title: "Methodology",
      content: "How we calculate construction suitability:",
      items: [
        "Machine learning models trained on historical data",
        "Multi-criteria decision analysis framework",
        "Continuous validation with real-world outcomes",
        "Regular model updates for accuracy"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#222831] text-[#EEEEEE] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl pt-20 font-bold mb-4">Documentation</h1>
          <p className="text-xl text-[#76ABAE] max-w-3xl mx-auto">
            Comprehensive guide to using our Construction Suitability Prediction System
          </p>
        </div>

        {/* Documentation Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <div 
              key={index}
              className="bg-[#31363F] rounded-xl p-6 border border-[#76ABAE]/20 hover:border-[#76ABAE]/40 transition-colors duration-300"
            >
              <h2 className="text-2xl font-semibold mb-3 text-[#76ABAE]">{section.title}</h2>
              <p className="mb-4">{section.content}</p>
              <ul className="space-y-2">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <span className="text-[#76ABAE] mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional Resources */}
        <div className="mt-16 bg-[#31363F] rounded-xl p-8 border border-[#76ABAE]/30">
          <h2 className="text-2xl font-semibold mb-4 text-[#76ABAE]">Additional Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Technical Specifications</h3>
              <p className="text-sm text-[#EEEEEE]/80">Detailed technical documentation of our algorithms</p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">API Documentation</h3>
              <p className="text-sm text-[#EEEEEE]/80">Integration guide for developers</p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Case Studies</h3>
              <p className="text-sm text-[#EEEEEE]/80">Real-world applications and results</p>
            </div>
          </div>
          <button className="mt-6 px-6 py-2 bg-[#76ABAE] hover:bg-[#5d8c9e] text-[#EEEEEE] rounded-lg transition-colors duration-300 font-medium">
            Download Full Documentation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Documentation;