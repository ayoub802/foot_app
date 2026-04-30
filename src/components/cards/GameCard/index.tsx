const GameCard = () => {
  return (
    <div className="bg-[#323430] cursor-pointer rounded-2xl py-3 px-2 ">
      <div className="grid grid-cols-3">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 overflow-hidden grid place-content-center">
            <img
              src="/Chelsea.png"
              alt="Chelsea Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-[10px] text-white">Chelsea</span>
        </div>

        <div className=" grid place-content-center">
          <div className="grid items-center justify-center gap-1 text-center">
            <p className="text-[10px] font-medium text-center text-[#9da0a2]">
              21.07.2025
            </p>
            <span className="text-white text-sm font-guardians">01:00</span>
            <h3 className="text-[10px] font-normal text-center text-[#9da0a2]">
              Omar Fekri Pitch
            </h3>
          </div>
        </div>

        <div className="flex flex-col  items-center gap-2">
          <div className="w-8 h-8 overflow-hidden grid place-content-center">
            <img
              src="/Manchester City.png"
              alt="Manchester City Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-[10px] text-white">Manchester City</span>
        </div>
      </div>

      <div className="flex justify-between gap-2 mt-4 w-full">
        {/* <button className="text-xs px-3 py-2.5 rounded-lg border border-white bg-transparent text-white w-full">
          More Details
        </button> */}
        <button className="text-xs px-3 py-2.5 rounded-lg border border-[#e9fb6540] shadow-md hover:bg-[#e9fb65] hover:text-[#282929] transition-all duration-300 font-normal tracking-wider bg-[#282929] text-[#e9fb65] w-full">
          Join
        </button>
      </div>
    </div>
  );
};

export default GameCard;
