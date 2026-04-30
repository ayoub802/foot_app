import { Location01Icon, StarFaceIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";

const TeamCard = () => {
  return (
    <div className="bg-[#202021] border border-[#2c2c2c] rounded-xl px-5 py-4.5 h-auto space-y-4">
      <div className="flex items-center justify-between w-full">
        <TeamInfo />

        <div className="flex flex-col items-center gap-2">
          <button className="text-xs text-white bg-[#282929] px-5 py-1.5 rounded-2xl hover:bg-[#373942] transition-colors w-full h-9">
            Challenge
          </button>
          <button className="text-xs text-primary-text-ground font-medium bg-primary-ground px-5 py-1.5 rounded-2xl hover:bg-[#373942] transition-colors w-full h-9">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

const TeamInfo = () => {
  return (
    <div className="relative z-30">
      <div className="flex items-center gap-2.5">
        <div className="rounded-md overflow-hidden w-16 h-[4.5rem] ">
          <img
            src={
              "https://bion-assets-production.s3.amazonaws.com/uploads/clubs/db73fef5-3af9-45cc-95c7-21db35bc12cf/logo.png?v=63866143785"
            }
            alt={"Union Nogueirense F. C."}
            className="w-full h-full object-contain p-1"
          />
        </div>
        <div className="mt-2">
          <h3 className="text-white text-sm">Union Nogueirense F. C.</h3>
          <div className="flex items-center gap-1.5">
            <HugeiconsIcon
              icon={Location01Icon}
              size={13}
              className="text-muted-foreground"
              strokeWidth={1.5}
            />
            <span className="text-xs text-muted-foreground">
              Der Sultan, El Fida
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <div>
          <h3 className="text-muted-foreground text-xs">Last 5 games</h3>
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                i < 2 ? "bg-green-400" : i != 3 ? "bg-gray-600" : "bg-red-600"
              }`}
              key={i}
            ></div>
            // <HugeiconsIcon
            //   key={i}
            //   icon={StarFaceIcon}
            //   size={12}
            //   className={
            //   strokeWidth={1.5}
            // />
          ))}
        </div>
      </div>
    </div>
  );
};

// const FieldPitch = () => {
//   return (
//     <div className="relative inline-flex w-full overflow-hidden h-full">
//       <svg
//         fill="none"
//         viewBox="0 0 266 166"
//         xmlns="http://www.w3.org/2000/svg"
//         className="text-[#373942] w-2/3 mx-auto h-full rotate-90"
//       >
//         <path d="M133 1v164" stroke="currentColor" strokeLinejoin="round" />
//         <circle
//           cx="133"
//           cy="83"
//           r="32"
//           stroke="currentColor"
//           strokeLinejoin="round"
//         />
//         <path
//           d="M33 99c8.837 0 16-7.163 16-16s-7.163-16-16-16m0-20H1v72h32z"
//           stroke="currentColor"
//           strokeLinejoin="round"
//         />
//         <path
//           stroke="currentColor"
//           strokeLinejoin="round"
//           d="M17 67H1v32h16zm216 0c-8.837 0-16 7.163-16 16s7.163 16 16 16m0 20h32V47h-32z"
//         />
//         <path
//           stroke="currentColor"
//           strokeLinejoin="round"
//           d="M249 99h16V67h-16z"
//         />
//         <rect
//           x="1"
//           y="1"
//           width="264"
//           height="164"
//           rx="7"
//           stroke="currentColor"
//         />
//       </svg>
//     </div>
//   );
// };

// const TeamDetails = () => {
//   return (
//     <div className="grid gap-4 text-sm text-white">
//       <div className="flex justify-between">
//         <span className="text-muted-foreground text-xs">Founded</span>
//         <span className="text-xs">May, 2009</span>
//       </div>
//       <div className="flex justify-between">
//         <span className="text-muted-foreground text-xs">Captain</span>
//         <span className="text-xs">Ahmed Benali</span>
//       </div>
//       <div className="flex justify-between">
//         <span className="text-muted-foreground text-xs">Members</span>
//         <span className="text-xs">13 Players</span>
//       </div>
//       <div className="flex justify-between">
//         <span className="text-muted-foreground text-xs">Members</span>
//         <span className="text-xs">13 Players</span>
//       </div>
//       <div className="flex justify-between">
//         <span className="text-muted-foreground text-xs">Members</span>
//         <span className="text-xs">13 Players</span>
//       </div>
//       <div className="flex justify-between">
//         <span className="text-muted-foreground text-xs">Members</span>
//         <span className="text-xs">13 Players</span>
//       </div>
//       <div className="flex justify-between">
//         <span className="text-muted-foreground text-xs">Members</span>
//         <span className="text-xs">13 Players</span>
//       </div>
//       <div className="flex justify-between">
//         <span className="text-muted-foreground text-xs">Members</span>
//         <span className="text-xs">13 Players</span>
//       </div>
//     </div>
//   );
// };

export default TeamCard;
