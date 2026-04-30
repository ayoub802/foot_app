import { useState } from "react";
import { motion } from "framer-motion";
const LeaderBoardTabs = () => {
  let tabs = [
    { id: "world", label: "Top Players" },
    { id: "ny", label: "Top Soccers" },
    { id: "business", label: "Best Teams" },
  ];
  let [activeTab, setActiveTab] = useState(tabs[0].id);
  return (
    <div className="flex space-x-4 justify-center bg-[#1d1c1b] px-2 py-1.5 rounded-4xl max-w-max mx-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`${
            activeTab === tab.id ? "" : "hover:text-white/60"
          } relative rounded-full px-2.5 py-1 text-[13px] font-normal text-white outline-sky-400 transition focus-visible:outline-2`}
          style={{
            WebkitTapHighlightColor: "transparent",
          }}
        >
          {activeTab === tab.id && (
            <motion.span
              layoutId="bubble"
              className="absolute inset-0 z-10 bg-white mix-blend-difference"
              style={{ borderRadius: 9999 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default LeaderBoardTabs;
