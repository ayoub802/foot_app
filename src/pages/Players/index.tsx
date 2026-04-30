import React from "react";
import SearchPlayers from "./widget/search_players";
import PlayerCard from "./widget/player_card";

const PlayerPage = () => {
  return (
    <div className="container_md mt-4">
      <SearchPlayers />

      <div className="mt-15 grid grid-cols-4 gap-x-5 gap-y-7">
        {Array.from({ length: 12 }).map((_, i) => (
          <PlayerCard key={i} />
        ))}
      </div>
    </div>
  );
};

export default PlayerPage;
