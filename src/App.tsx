import { RouterProvider } from "react-router-dom";
import "./App.css";
import GameCard from "./components/cards/GameCard";
import PitchCard from "./components/cards/PitchCard";
import PlayerCard from "./components/cards/PlayerCard";
import MapView from "./components/MapView";
import { Button } from "./components/ui/button";
import { DialogProvider } from "./context";
import Layout from "./Layout";
import SearchListMap from "./pages/Explore";
import { router } from "./routes";
import { LoadScript } from "@react-google-maps/api";
const libraries: "places"[] = ["places"];
function App() {
  return (
    <DialogProvider>
      <LoadScript
        googleMapsApiKey={"AIzaSyCAEN_LmdcHexkYXInGOpRkgmsn5tmb4Vo"}
        libraries={libraries}
        // loadingElement={
        //   <div className="max-w-2xl mx-auto my-8">
        //     <div className="bg-[#28292950] backdrop-blur-md border border-[#282929] py-2 px-4 rounded-full">
        //       <div className="flex items-center gap-3">
        //         {/* <Search className="w-5 h-5 text-gray-400" /> */}
        //         <div className="flex-1">
        //           <div className="w-full bg-transparent text-white placeholder-gray-400 outline-none text-sm py-1">
        //             Loading Google Maps...
        //           </div>
        //         </div>
        //       </div>
        //     </div>
        //   </div>
        // }
      >
        <RouterProvider router={router} />
      </LoadScript>
    </DialogProvider>
  );
}

export default App;
