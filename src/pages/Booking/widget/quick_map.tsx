import { GoogleMap, Marker } from "@react-google-maps/api";

const QuickMap = () => {
  return (
    <div>
      <div className="mb-7">
        <h3 className="text-white text-lg">Where you’ll be</h3>
        <span className="text-sm text-gray-500">
          Casablanca, Casablanca-Settat, Morocco
        </span>
      </div>

      <div className="overflow-hidden rounded-3xl">
        <GoogleMap
          mapContainerStyle={{
            width: "100%",
            height: "45vh",
          }}
          center={{
            lat: 33.5731,
            lng: -7.5898,
          }}
          zoom={14}
          options={{
            styles: [
              {
                featureType: "poi",
                elementType: "labels",
                stylers: [{ visibility: "off" }],
              },
            ],
          }}
        >
          <Marker position={{ lat: 33.5731, lng: -7.6054 }} />
        </GoogleMap>
      </div>
    </div>
  );
};

export default QuickMap;
