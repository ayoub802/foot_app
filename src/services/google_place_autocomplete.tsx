import { LoadScript } from "@react-google-maps/api";

const GoogleMapsLoader = ({ children }: { children: React.ReactNode }) => {
  return (
    <LoadScript
      googleMapsApiKey={"AIzaSyB41DRUbKWJHPxaFjMAwdrzWzbVKartNGg"}
      libraries={["places"]}
    >
      {children}
    </LoadScript>
  );
};

export default GoogleMapsLoader;
