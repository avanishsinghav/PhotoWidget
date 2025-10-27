import React from "react";
import FirstWidget from "./Component/firstWidget";
import SecondWidget from "./Component/secondWidget";
import "./App.css"; // Make sure scrollbar styles are imported

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0f19] flex justify-center items-center p-8 overflow-hidden">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="hidden md:flex items-center justify-center"></div>

        <div className="flex flex-col space-y-8 overflow-hidden">
          <FirstWidget />

          <SecondWidget />
        </div>
      </div>
    </div>
  );
}
