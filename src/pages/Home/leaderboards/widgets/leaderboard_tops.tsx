import PlayerImage from "@/components/cards/PlayerCard/playerImage";
import { FaCaretDown, FaStar } from "react-icons/fa";

const LeaderBoardTops = () => {
  return (
    <div className="bg-transparent rounded-xl max-w-sm md:mx-w-md mx-auto mt-20">
      <div className="flex justify-center items-end gap-10 text-center relative">
        <div>
          <FaStar className="absolute text-gray-600 z-5 top-8 left-8" />
          <FaStar className="absolute text-gray-600 z-5 -top-3 left-[55px] text-sm" />
          <FaStar className="absolute text-gray-600 z-5 top-8 left-[95px] text-sm" />
          <FaStar className="absolute text-gray-600 z-5 -top-6 left-[100px] text-lg" />
          <FaStar className="absolute text-gray-600 z-5 top-8 right-8" />
          <FaStar className="absolute text-gray-600 z-5 -top-3 right-[55px] text-sm" />
          <FaStar className="absolute text-gray-600 z-5 top-8 right-[95px] text-sm" />
          <FaStar className="absolute text-gray-600 z-5 -top-6 right-[100px] text-lg" />
        </div>

        <div className="flex flex-col items-center text-white">
          <div className="relative">
            <span className="text-white font-bold mb-1 -top-[40px] absolute left-1/2 transform -translate-x-1/2">
              2
            </span>
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full bg-[#e9fb65] blur-xl opacity-75"></div>
              <PlayerShape />
            </div>
            <div className="absolute -top-[20px] left-1/2 transform -translate-x-1/2">
              <FaCaretDown className="text-[#e9fb65] text-xs" />
            </div>
          </div>
          <div className="bg-[#e9fb65] text-black font-medium  px-3 py-2 rounded-t-xl mt-4 w-22 pb-10">
            <div className="text-[13px] leading-[100%]">
              Younes <br /> Ayoub
            </div>
            <div className="text-lg font-medium mt-2">
              <div className="rounded-md overflow-hidden w-16 h-[2rem] ">
                <img
                  src={
                    "https://bion-assets-production.s3.amazonaws.com/uploads/clubs/db73fef5-3af9-45cc-95c7-21db35bc12cf/logo.png?v=63866143785"
                  }
                  alt={"Union Nogueirense F. C."}
                  className="w-full h-full object-contain p-1"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center text-white">
          <div className="relative">
            <span className="text-white font-bold mb-1 -top-[50px] absolute left-1/2 transform -translate-x-1/2 text-2xl">
              👑
            </span>
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full bg-[#e9fb65] blur-xl opacity-75"></div>
              {/* <img
                src="https://images.pexels.com/photos/1115697/pexels-photo-1115697.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                className="relative w-20 h-20 rounded-full border-4 border-[#e9fb65] object-cover"
              /> */}
              <div className="overflow-hidden scale-90">
                <PlayerShape />
              </div>
            </div>
            <div className="absolute -top-[20px] left-1/2 transform -translate-x-1/2">
              <FaCaretDown className="text-[#e9fb65] text-xs" />
            </div>
          </div>
          <div className="bg-[#e9fb65] text-black font-medium  px-3 py-2 rounded-t-xl mt-4 w-24 pb-16">
            <div className="text-[13px] leading-[100%]">
              Younes <br /> Ayoub
            </div>
            <div className="text-lg font-medium mt-2">
              {" "}
              <div className="rounded-md overflow-hidden w-16 h-[2rem] ">
                <img
                  src={
                    "https://bion-assets-production.s3.amazonaws.com/uploads/clubs/db73fef5-3af9-45cc-95c7-21db35bc12cf/logo.png?v=63866143785"
                  }
                  alt={"Union Nogueirense F. C."}
                  className="w-full h-full object-contain p-1"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center text-white">
          <div className="relative z-50">
            <span className="text-white font-bold mb-1 -top-[40px] absolute left-1/2 transform -translate-x-1/2">
              3
            </span>
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full bg-[#e9fb65] blur-xl opacity-75"></div>
              <PlayerShape />
            </div>
            <div className="absolute -top-[20px] left-1/2 transform -translate-x-1/2">
              <FaCaretDown className="text-[#e9fb65] text-xs" />
            </div>
          </div>
          <div className="bg-[#e9fb65] text-black font-medium px-3 py-2 rounded-t-xl mt-4 w-20 pb-6">
            <div className="text-[13px] leading-[100%]">
              Younes <br /> Ayoub
            </div>
            <div className="text-lg font-medium mt-2">
              {" "}
              <div className="rounded-md overflow-hidden w-16 h-[2rem] ">
                <img
                  src={
                    "https://bion-assets-production.s3.amazonaws.com/uploads/clubs/db73fef5-3af9-45cc-95c7-21db35bc12cf/logo.png?v=63866143785"
                  }
                  alt={"Union Nogueirense F. C."}
                  className="w-full h-full object-contain p-1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div
        className="w-full overflow-hidden ml-2 relative"
        style={{ marginTop: "-80px" }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#282929"
            fill-opacity="1"
            d="M0,160L120,170.7C240,181,480,203,720,202.7C960,203,1200,181,1320,170.7L1440,160L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"
          ></path>
        </svg>
      </div> */}

      {/*  */}
    </div>
  );
};

const PlayerShape = () => {
  return (
    <div className="overflow-hidden relative">
      <svg
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-20 h-28 relative z-10"
      >
        <path
          d="M211.145 39.386v-.001L204.99 26.2l-.002-.004a6.356 6.356 0 0 0-1.843-2.274 6.734 6.734 0 0 0-2.696-1.253h-.002L130.323 6.764s0 0 0 0a10.591 10.591 0 0 0-4.698 0s0 0 0 0L55.497 22.67l.11.488-.11-.488a6.73 6.73 0 0 0-2.667 1.264 6.35 6.35 0 0 0-1.819 2.263l-.001.003-6.154 13.182v.001a5.263 5.263 0 0 1-1.35 1.754c-.575.49-1.254.86-1.992 1.087l-.005.002-24.512 7.799a6.418 6.418 0 0 0-3.223 2.183 5.955 5.955 0 0 0-1.274 3.594h0v195.156a5.962 5.962 0 0 0 1.276 3.592 6.423 6.423 0 0 0 3.22 2.184l.005.002 107.765 34.275h.002c2.083.652 4.329.652 6.412 0h.002l107.817-34.275.004-.002a6.425 6.425 0 0 0 3.221-2.184 5.962 5.962 0 0 0 1.276-3.592V55.831a5.956 5.956 0 0 0-1.274-3.594 6.417 6.417 0 0 0-3.223-2.183h-.005l-24.507-7.799h-.004a5.602 5.602 0 0 1-1.996-1.1 5.257 5.257 0 0 1-1.346-1.77Z"
          stroke="currentcolor"
          stroke-linecap="round"
          stroke-linejoin="round"
          shape-rendering="geometricPrecision"
          className="scale-30 stroke-[5] stroke-[#FFD700]"
        ></path>
      </svg>
      <div className="w-0 overflow-hidden">
        <PlayerImage className="!-top-0 -z-0" />
      </div>
    </div>
  );
};

export default LeaderBoardTops;
