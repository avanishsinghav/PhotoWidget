import React, { useState } from "react";

const FirstWidget = () => {
  const [activeTab, setActiveTab] = useState("about");

  const tabContent = {
    about: (
      <div className="text-gray-300 text-[15px] space-y-3 leading-relaxed">
        <p>
          Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
          working at this awesome company for 3 years now.
        </p>
        <p>
          I was born and raised in Albany, NY & have been living in Santa Carla
          for the past 10 years with my wife Tiffany and my 4-year-old twin
          daughters — Emma and Ella. Both of them are just starting school, so
          my calendar is usually blocked between 9–10 AM.
        </p>
      </div>
    ),
    experiences: (
      <ul className="list-disc ml-6 text-gray-300 text-[15px] space-y-2 leading-relaxed">
        <li>3 years at Salesforce as a Sales Representative</li>
        <li>5 years at HubSpot managing client relationships</li>
        <li>Certified Salesforce Consultant</li>
      </ul>
    ),
    recommended: (
      <p className="text-gray-300 text-[15px] leading-relaxed">
        “Dave is one of the best reps I’ve ever worked with — efficient, kind,
        and always delivers results.” —{" "}
        <strong className="text-gray-100">John Carter, Manager</strong>
      </p>
    ),
  };

  return (
    <div className="bg-[#1b2436] p-6 rounded-2xl shadow-2xl border border-[#2b354b]/40 w-full h-full flex flex-col justify-between">
      {/* Tabs */}
      <div className="flex justify-center mb-6 w-full">
        <div className="flex bg-[#101829] rounded-3xl p-2 w-full max-w-md md:max-w-lg lg:max-w-xl gap-2">
          {["about", "experiences", "recommended"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative flex-1 px-4 py-3 rounded-2xl text-base md:text-lg font-semibold text-center overflow-hidden transition-all duration-300
  ${
    activeTab === tab
      ? "bg-[#2b364b] text-white shadow-inner"
      : "text-gray-400 hover:text-white hover:bg-[rgba(80,47,113,0.3)]"
  }`}
            >
              {tab === "about"
                ? "About Me"
                : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content Box */}
      <div className="max-h-60 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-[#32466b] scrollbar-track-transparent">
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default FirstWidget;
