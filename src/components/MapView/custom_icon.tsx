import L from "leaflet";
import { TbSoccerField } from "react-icons/tb";
import ReactDOMServer from "react-dom/server";
import { IoIosFootball } from "react-icons/io";

// Custom football icon (you can use any URL here)
export const footballIcon = L.divIcon({
  className: "custom-marker", // This is your custom CSS class
  html: ReactDOMServer.renderToString(
    <div className="relative h-10 cursor-pointer w-10">
      <div className="absolute left-[60%] bottom-[0px] -translate-x-2/3 translate-y-0 rotate-45 w-2 h-2 bg-[#14241c] rounded-[2px]"></div>
      <div className="h-10 w-10 bg-[#14241c] justify-center flex items-center rounded-xl absolute">
        <IoIosFootball size={20} color="#a9fe06" />
      </div>
      <div
        className="absolute left-[60%] bottom-[-1px] w-[10px] h-[10px] rounded-[2px] rotate-[45deg] translate-x-[-50%]"
        style={{
          background: "linear-gradient(135deg, rgba(0,0,0,0) 50%, #14241c 50%)",
          zIndex: "auto",
        }}
      ></div>
    </div>
  ),
  iconAnchor: [15, 35],
  popupAnchor: [0, -30],
});
