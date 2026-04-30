import { GoogleMap, Marker } from "@react-google-maps/api";
import { PITCHES } from "@/constant";

const containerStyle = {
  width: "100%",
  height: "100vh",
};

const center = {
  lat: 33.5731,
  lng: -7.5898,
};

const createMarkerIcon = () => ({
  url: `data:image/svg+xml;utf-8,
    <svg width="40" height="60" viewBox="0 0 40 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 0C11 0 4 7 4 16c0 11 16 28 16 28s16-17 16-28c0-9-7-16-16-16z" fill="1d1d1a"/>
      <circle cx="20" cy="18" r="6" fill="black" />
      <text x="20" y="20" text-anchor="middle" font-size="12" font-weight="bold" fill="green">⚽</text>
    </svg>`,
  scaledSize: new window.google.maps.Size(40, 70),
  anchor: new window.google.maps.Point(20, 60),
});

const MapView = () => {
  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={13}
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
      {PITCHES.map((pitch) => (
        <Marker
          key={pitch.id}
          position={{ lat: pitch.latitude, lng: pitch.longitude }}
          icon={createMarkerIcon()}
        />
      ))}
    </GoogleMap>
  );
};

export default MapView;
