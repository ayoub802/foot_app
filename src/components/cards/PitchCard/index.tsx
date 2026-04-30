import React from "react";

type Player = {
  label: string;
  position: string;
  top: string;
  left: string;
  color?: string;
  textColor?: string;
};

const PLAYERS: Player[] = [
  {
    label: "GK",
    position: "Goalkeeper",
    top: "45%",
    left: "0.25rem",
    color: "#e9fa64",
    textColor: "#282929",
  },
  // { label: "LB", position: "Left Back", top: "1.25rem", left: "3.5rem" },
  // { label: "CB", position: "Center Back", top: "45%", left: "3.5rem" },
  // { label: "RB", position: "Right Back", top: "11.2rem", left: "3.5rem" },
  // { label: "DM", position: "Def. Midfielder", top: "45%", left: "29%" },
  // { label: "CM", position: "Center Mid.", top: "45%", left: "46%" },
  // { label: "LM", position: "Left Mid.", top: "1.25rem", left: "46%" },
  // { label: "RM", position: "Right Mid.", top: "11.2rem", left: "46%" },
  // { label: "AM", position: "Att. Midfielder", top: "45%", left: "66.66%" },
  // { label: "LW", position: "Left Wing", top: "1.25rem", left: "83.3%" },
  // { label: "RW", position: "Right Wing", top: "11.2rem", left: "83.3%" },
  // { label: "ST", position: "Striker", top: "45%", left: "90%" },
];

const PlayerDot = ({ label, top, left, color = "#666", textColor }: Player) => (
  <div
    className="absolute leading-[100%] rounded-full overflow-hidden w-7 h-7 border-2  border-[#282929] outline-1 outline-white/50 font-medium grid place-content-center text-white text-[9px]"
    style={{ top, left, backgroundColor: color, color: textColor }}
  >
    <span>{label}</span>
  </div>
);

const PitchCard = () => {
  return (
    <div className="relative inline-flex w-full">
      {/* Background pattern */}
      <svg
        width="264"
        height="164"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#373942] absolute left-0 top-0 h-full w-full"
      >
        <g opacity="0.1" fill="currentColor">
          <path
            opacity="0.6"
            d="m69.206 105.963-7.147 1.787L-65 229.464l2.647 2.536 28.147-26.963 7.147-1.787L100 81.536 97.353 79l-28.147 26.963Z"
          />
          <path d="m182.206 32.963-7.147 1.787L48 156.464 50.647 159l28.147-26.963 7.147-1.787L213 8.536 210.353 6l-28.147 26.963Z" />
        </g>
      </svg>

      {/* Field drawing */}
      <svg
        fill="none"
        viewBox="0 0 266 166"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#373942] w-full"
      >
        <path d="M133 1v164" stroke="currentColor" strokeLinejoin="round" />
        <circle
          cx="133"
          cy="83"
          r="32"
          stroke="currentColor"
          strokeLinejoin="round"
        />
        <path
          d="M33 99c8.837 0 16-7.163 16-16s-7.163-16-16-16m0-20H1v72h32z"
          stroke="currentColor"
          strokeLinejoin="round"
        />
        <path
          stroke="currentColor"
          strokeLinejoin="round"
          d="M17 67H1v32h16zm216 0c-8.837 0-16 7.163-16 16s7.163 16 16 16m0 20h32V47h-32z"
        />
        <path
          stroke="currentColor"
          strokeLinejoin="round"
          d="M249 99h16V67h-16z"
        />
        <rect
          x="1"
          y="1"
          width="264"
          height="164"
          rx="10"
          stroke="currentColor"
        />
      </svg>

      {/* Players */}
      {PLAYERS.map((player) => (
        <PlayerDot key={player.label} {...player} />
      ))}
    </div>
  );
};

export default PitchCard;
