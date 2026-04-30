import React from "react";
import TeamCard from "./team_card";

const TeamsPage = () => {
  return (
    <div className="container__home mt-4">
      <div className="text-center my-8">
        <h1 className="text-white text-2xl font-medium">Discover Teams</h1>
        <p className="text-white mt-2 text-sm font-normal">
          This is the teams page where you can manage your teams.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        {Array.from({ length: 1 }).map((_, index) => (
          <TeamCard key={index} />
        ))}
      </div>
    </div>
  );
};

export default TeamsPage;
