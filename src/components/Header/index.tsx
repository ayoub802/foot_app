import Navigation from "./navigation";
import LogoHeader from "./logo_header";
import ActionsButtons from "./actions_buttons";

const Header = () => {
  return (
    <header className="py-2.5  bg-[#28292950] backdrop-blur-md px-4 text-white border-b border-[#282929]">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between">
        <LogoHeader />
        <Navigation />
        <ActionsButtons />
      </div>
    </header>
  );
};

export default Header;
