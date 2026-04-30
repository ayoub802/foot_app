import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  FootballPitchIcon,
  Home04Icon,
  Shield01Icon,
  SuperMarioToadIcon,
  Ticket01Icon,
} from "@hugeicons/core-free-icons";
import {
  HomeSolidIcons,
  PitchIcons,
  PlayerIcons,
  ShieldIcon,
} from "@/constant/icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { useLocation, useNavigate } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNaigate = (path_name: String) => {
    navigate(`/${path_name}`);
  };

  const isActive = (path: string) => {
    if (path === "") {
      return location.pathname === "/";
    }
    return location.pathname === `/${path}`;
  };

  return (
    <ul className="flex items-center gap-12">
      <li>
        <Tooltip>
          <TooltipTrigger>
            <div
              className="cursor-pointer w-12 h-12 rounded-full transition-all duration-300 bg-transparent hover:text-primary-ground hover:bg-[#282929] flex items-center justify-center"
              role="button"
              onClick={() => handleNaigate("")}
            >
              {isActive("") ? (
                <HomeSolidIcons
                  width={28}
                  height={28}
                  fill="#e9fb65"
                  color="#e9fb65"
                />
              ) : (
                <HugeiconsIcon
                  icon={Home04Icon}
                  size={27}
                  strokeWidth={1.5}
                  className="hover:stroke-primary-ground"
                />
              )}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Home</p>
          </TooltipContent>
        </Tooltip>
      </li>
      <li>
        <Tooltip>
          <TooltipTrigger>
            <div
              className="cursor-pointer w-12 h-12 rounded-full transition-all duration-300 bg-transparent hover:text-primary-ground hover:bg-[#282929] flex items-center justify-center"
              role="button"
              onClick={() => handleNaigate("explore")}
            >
              {isActive("explore") ? (
                <PitchIcons
                  width={28}
                  height={28}
                  fill="#e9fb65"
                  color="#e9fb65"
                />
              ) : (
                <HugeiconsIcon
                  icon={FootballPitchIcon}
                  size={29}
                  strokeWidth={1.2}
                  className=" transition duration-200"
                />
              )}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Explore</p>
          </TooltipContent>
        </Tooltip>

        {/*  */}
      </li>
      <li>
        <Tooltip>
          <TooltipTrigger>
            <div
              className="cursor-pointer w-12 h-12 rounded-full transition-all duration-300 bg-transparent hover:text-primary-ground hover:bg-[#282929] flex items-center justify-center"
              role="button"
              onClick={() => handleNaigate("teams")}
            >
              {isActive("teams") ? (
                <ShieldIcon
                  width={28}
                  height={28}
                  // className="activeIcons"
                  fill="#e9fb65"
                  color="#e9fb65"
                />
              ) : (
                <HugeiconsIcon
                  icon={Shield01Icon}
                  size={27}
                  strokeWidth={1.5}
                />
              )}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Teams</p>
          </TooltipContent>
        </Tooltip>

        {/* <ShieldIcon
            width={28}
            height={28}
            />
          </TooltipTrigger>
          <TooltipContent>
            <p>Teams</p>
          </TooltipContent>
        </Tooltip>

        {/* */}
      </li>
      <li>
        <Tooltip>
          <TooltipTrigger>
            <div
              className="cursor-pointer w-12 h-12 rounded-full transition-all duration-300 bg-transparent hover:text-primary-ground hover:bg-[#282929] flex items-center justify-center"
              role="button"
              onClick={() => handleNaigate("players")}
            >
              {isActive("players") ? (
                <PlayerIcons
                  fill="#e9fb65"
                  color="#e9fb65"
                  width={28}
                  height={28}
                />
              ) : (
                <HugeiconsIcon
                  icon={SuperMarioToadIcon}
                  size={27}
                  strokeWidth={1.5}
                />
              )}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Players</p>
          </TooltipContent>
        </Tooltip>

        {/*  */}
      </li>
    </ul>
  );
};

export default Navigation;
