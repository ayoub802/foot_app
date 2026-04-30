import React from "react";

const Copyright = () => {
  const currentYear = new Date().getFullYear();
  return (
    <div className="text-center text-xs text-white ">
      Copyrights © {currentYear} All rights reserverd to .....
    </div>
  );
};
export default Copyright;
