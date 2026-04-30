import React from "react";

interface props {
  title: string;
}

const TitleText: React.FC<props> = ({ title }) => {
  return (
    <h2 className="font-stretch-100% text-clip leading-loose text-base text-white">
      {title}
    </h2>
  );
};

export default TitleText;
