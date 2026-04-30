import { FaStar } from "react-icons/fa6";

type RatingBarProps = {
  stars: number;
  percent: number; // % of users who gave this rating (e.g., 70 = 70%)
};

const RatingBar: React.FC<RatingBarProps> = ({ stars, percent }) => (
  <div className="flex items-center gap-3">
    {/* Stars */}
    <div className="flex items-center justify-end gap-1.5 w-40">
      {Array.from({ length: stars }).map((_, index) => (
        <FaStar key={index} size={12} color="white" />
      ))}
    </div>

    {/* Progress bar */}
    <div className="w-[14rem] bg-[#2d2d2d] rounded-full h-1 overflow-hidden">
      <div
        className="bg-white h-1 rounded-full"
        style={{ width: `${percent}%` }}
      />
    </div>
  </div>
);

const RatingReview: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-2 text-white mb-1">
        <h4 className="text-lg font-normal text-white">Rating & Review</h4>
      </div>

      {/* Summary and bars */}
      <div className="flex items-end justify-between">
        {/* Total rating */}
        <div>
          <h3 className="text-white font-semibold text-[4rem] leading-[100%]">
            4.3
            <span className="text-sm text-[#5E6170] pl-2 font-normal">
              20 Ratings
            </span>
          </h3>
        </div>

        {/* Rating breakdown */}
        <div className="grid gap-1.5">
          <RatingBar stars={5} percent={70} />
          <RatingBar stars={4} percent={50} />
          <RatingBar stars={3} percent={30} />
          <RatingBar stars={2} percent={15} />
          <RatingBar stars={1} percent={5} />
        </div>
      </div>
    </div>
  );
};

export default RatingReview;
