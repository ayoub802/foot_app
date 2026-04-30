import { OliveBranchLeft, OliveBranchRight } from "@/constant/icons";
import { FaStar } from "react-icons/fa6";

const SmallFavorite = () => {
  return (
    <div className="px-7 py-5 rounded-3xl w-full border border-[#282929]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <OliveBranchLeft />
            <h3 className="text-white text-center leading-5 text-base text-clip">
              Guest <br /> Favorite
            </h3>
            <OliveBranchRight />
          </div>

          <h3 className="text-white text-base leading-6">
            One of the most loved homes on
            <br /> Airbnb, according to guests
          </h3>
        </div>

        <div className="flex items-center gap-5">
          <div className="grid gap-1.5 items-center justify-center">
            <h3 className="text-white text-xl text-center font-medium">5.0</h3>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index}>
                  <FaStar size={10} color="white" />
                </div>
              ))}
            </div>
          </div>
          <div className="w-[1px] h-[4rem] bg-[#282929]" />
          <div className="grid gap-1.5 items-center justify-center">
            <h3 className="text-white text-xl text-center font-medium ">13</h3>
            <p className="leading-[100%] text-xs text-white font-light">
              Reviews
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmallFavorite;
