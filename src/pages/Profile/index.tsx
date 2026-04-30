import PlayerCard from "@/components/cards/PlayerCard";
import PositionCard from "./widget/position_card";
import CurrentClub from "./widget/current_club";
import Information from "./widget/informations";

const ProfilePlayer = () => {
  return (
    <div className="container_md">
      <div className="my-8">
        <div className="grid grid-cols-4 gap-5 row-auto px-6">
          <PlayerCard />
          <CurrentClub />
          <PositionCard />
          <PositionCard />
        </div>

        <div className="mt-8">
          <Information />
        </div>
      </div>
    </div>
  );
};

export default ProfilePlayer;
