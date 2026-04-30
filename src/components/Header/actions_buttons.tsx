import { HugeiconsIcon } from "@hugeicons/react";
import { Globe02Icon } from "@hugeicons/core-free-icons";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useDialog } from "@/context";
import MultiLanguage from "./language_modal";
import { useNavigate } from "react-router-dom";

const ActionsButtons = () => {
  const { openDialog } = useDialog();

  const navigate = useNavigate();
  const handleClick = () => {
    openDialog(<MultiLanguage />, "Choose a language and region");
  };

  const handleNavigateProfile = () => {
    navigate("/player-profile");
  };
  return (
    <div className="flex items-center gap-3">
      <div
        role="button"
        onClick={handleClick}
        className="flex items-center justify-center w-10 h-10 bg-[#282929] rounded-full cursor-pointer text-white duration-300 hover:text-primary-ground transition-colors"
      >
        <HugeiconsIcon icon={Globe02Icon} size={22} strokeWidth={1.5} />
      </div>
      <div
        onClick={handleNavigateProfile}
        role="button"
        className="flex items-center justify-center rounded-full cursor-pointer text-white"
      >
        <Avatar className="w-10 h-10">
          <AvatarImage src="https://github.com/leerob.png" alt="@leerob" />
          <AvatarFallback className="bg-[#282929]">LR</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
};

export default ActionsButtons;
