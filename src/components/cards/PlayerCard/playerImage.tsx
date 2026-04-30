import React from "react";

interface PlayerImageProps {
  playerImageUrl?: string;
  className?: string;
}
const PlayerImage: React.FC<PlayerImageProps> = ({
  playerImageUrl = "/player_skeleton.png",
  className,
}) => {
  return (
    <>
      <img
        src={playerImageUrl}
        className={`h-auto absolute top-0 left-0 w-full mask-no-repeat ${className}`}
      />
    </>
  );
};

export default PlayerImage;
