import React from "react";
import { Popup } from "react-leaflet";
import { Button } from "../ui/button";
import { Star } from "lucide-react";

interface PopupDetailProps {
  name: string;
  image: string;
  description: string;
  address: string;
  rating: number;
  price: number;
}
const PopupMap: React.FC<PopupDetailProps> = ({
  name,
  image,
  address,
  rating,
  price,
}) => {
  return (
    <Popup autoClose={false} closeOnClick={true} className="">
      <div
        style={{ fontFamily: "Poppins, sans-serif" }}
        className="!min-w-[15rem] w-full overflow-hidden"
      >
        <div className="flex flex-col gap-2 w-full text-white items-center ">
          <div className="overflow-hidden rounded-t-xl w-full min-w-24 h-44">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          {/* Details Section */}
          <div className="flex items-start flex-col w-full gap-2 px-4 pb-3">
            <div className="flex flex-col gap-1 w-full">
              <div className="flex items-center justify-between w-full">
                <h2 className="text-base font-medium text-white">{name}</h2>
                <div className="w-[3px] h-[3px] rounded-full bg-white" />
                <div className="flex items-center gap-1 ">
                  <Star color="#a9fe06" className="fill-[#a9fe06]" size={15} />{" "}
                  <span className="text-sm text-[#c3b6aa] font-normal">
                    {rating}
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-[#c3b6aa] font-[300]">{address}</p>
            </div>

            <h2 className="text-sm font-normal text-white">
              {price.toFixed(2)} DH
              <span className="text-xs text-[#c3b6aa]"> For hour</span>
            </h2>
            <Button className="w-full bg-[#a9fe06] text-[#14241c] rounded-full h-10 uppercase font-semibold my-2">
              <span>Reserve</span>
            </Button>
          </div>
        </div>
      </div>
    </Popup>
  );
};

export default PopupMap;
