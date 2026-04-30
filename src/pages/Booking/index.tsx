import { Wifi, Car, Users, Calendar, Clock, Shield } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import PitchGallery from "./widget/pitch_gallery";
import SmallFavorite from "./widget/small_favorite";
import QuickMap from "./widget/quick_map";
import RatingReview from "./widget/rating_review";
import CommentPlayers from "./widget/comment_players";
import BookingSide from "./widget/booking_side";
import AboutInfo from "./widget/about_info";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Amentities from "./widget/amentities";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiWebBrowsingIcon,
  Location06Icon,
  Mail01Icon,
  TelephoneIcon,
} from "@hugeicons/core-free-icons";

const BookingPage = () => {
  const images = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1517747614396-d21a78b850e8?fm=jpg&q=60&w=3000",
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9",
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1522778119026-d647f0596c20",
    },
    {
      id: 4,
      img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d",
    },
    {
      id: 5,
      img: "https://images.unsplash.com/photo-1748112448181-6992aa41a1a3",
    },
  ];

  const pitchData = {
    title: "Premium Football Pitch with Floodlights",
    location: "Central Sports Complex, Downtown",
    rating: 4.89,
    reviewCount: 127,
    pricePerHour: 45,
    host: {
      name: "Ahmed Sports Center",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      joinedYear: "2019",
      rating: 4.9,
      reviewCount: 245,
    },
    amenities: [
      { icon: <Users className="w-5 h-5" />, text: "Up to 22 players" },
      { icon: <Car className="w-5 h-5" />, text: "Free parking" },
      { icon: <Wifi className="w-5 h-5" />, text: "WiFi in changing rooms" },
      { icon: <Shield className="w-5 h-5" />, text: "Secure facility" },
      { icon: <Clock className="w-5 h-5" />, text: "Floodlights available" },
      { icon: <Calendar className="w-5 h-5" />, text: "Flexible booking" },
    ],
    description:
      "Experience football at its finest on our premium artificial grass pitch. Perfect for matches, training sessions, or casual games with friends. Our facility features professional-grade floodlights for evening games, modern changing rooms, and ample parking space.",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        {/* <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-current text-red-500" />
              <span className="font-medium text-white">{pitchData.rating}</span>
              <span className="text-gray-600">
                ({pitchData.reviewCount} reviews)
              </span>
            </div>
            <div className="flex items-center gap-1 text-white">
              <MapPin className="w-4 h-4" />
              <span className="underline">{pitchData.location}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-gray-900">
              <Share className="w-4 h-4" />
              Share
            </button>
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="flex items-center gap-2 text-sm font-medium text-white hover:text-gray-900"
            >
              <Heart
                className={`w-4 h-4 ${
                  isLiked ? "fill-current text-red-500" : ""
                }`}
              />
              Save
            </button>
          </div>
        </div> */}
      </div>

      <PitchGallery images={images} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-8">
        <div className="lg:col-span-3">
          <div className="mb-5">
            <h1 className="text-xl font-normal text-white">
              {pitchData.title}
            </h1>
            <div className="flex items-center gap-1.5">
              <span className="text-sm text-[#6A6A6A]">Turf</span>
              <span className="text-sm text-[#6A6A6A]">·</span>
              <span className="text-sm text-[#6A6A6A]">5 Pitches</span>
              <span className="text-sm text-[#6A6A6A]">·</span>
              <span className="text-sm text-[#6A6A6A]">Up to 22 players</span>
            </div>
          </div>

          <div className="mb-5">
            <div className="flex items-center gap-1.5">
              <div>
                <HugeiconsIcon
                  icon={Location06Icon}
                  size={20}
                  color="#5E6170"
                  strokeWidth={1.5}
                />
              </div>
              <h1 className="text-sm font-light text-white">
                Derb Sultan, Casablanca, Morocco
              </h1>
            </div>

            <div className="my-3">
              <div className="flex items-center gap-3.5">
                <div className="flex items-center gap-1.5">
                  <div>
                    <HugeiconsIcon
                      icon={AiWebBrowsingIcon}
                      size={18}
                      color="#5E6170"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h1 className="text-xs font-light text-[#6A6A6A]">
                    Visit Pitch Website
                  </h1>
                </div>

                <span className="text-[#6A6A6A]">·</span>

                <div className="flex items-center gap-1.5">
                  <div>
                    <HugeiconsIcon
                      icon={TelephoneIcon}
                      size={18}
                      color="#5E6170"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h1 className="text-xs font-light text-[#6A6A6A]">
                    +212 123 456 7890
                  </h1>
                </div>

                <span className="text-[#6A6A6A]">·</span>

                <div className="flex items-center gap-1.5">
                  <div>
                    <HugeiconsIcon
                      icon={Mail01Icon}
                      size={18}
                      color="#5E6170"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h1 className="text-xs font-light text-[#6A6A6A]">
                    example@gmail.com
                  </h1>
                </div>
              </div>
            </div>
          </div>
          <SmallFavorite />
          <div className="flex items-center gap-6 mt-4">
            <Avatar className="bg-[#212020] w-12 h-12 overflow-hidden">
              <AvatarImage
                src="https://merssultan.casablancacity.ma/couvertures/portail/tpx9Zoe9oC8PxYR1dlNWSb2N14XsjrsCU2a3pUkv.png"
                className="object-contain h-full w-full"
              />
              <AvatarFallback />
            </Avatar>
            <div>
              <h2 className="text-sm font-normal text-white mb-1">
                Pitch hosted by Mars Sultan
              </h2>
              <p className="text-[#6A6A6A] text-xs">
                Since Dec 2025 · Professional facility
              </p>
            </div>
          </div>
          {/* <div className="py-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              What this pitch offers
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pitchData.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="text-gray-700">{amenity.icon}</div>
                  <span className="text-gray-700">{amenity.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="py-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              About this pitch
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {pitchData.description}
            </p>
          </div>

          <div className="py-6">
            <div className="flex items-center gap-2 mb-6">
              <Star className="w-5 h-5 fill-current text-red-500" />
              <h3 className="text-lg font-semibold text-gray-900">
                {pitchData.rating} · {pitchData.reviewCount} reviews
              </h3>
            </div>
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="flex gap-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-gray-900">
                        {review.name}
                      </span>
                      <span className="text-gray-500 text-sm">·</span>
                      <span className="text-gray-500 text-sm">
                        {review.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3 h-3 fill-current text-red-500"
                        />
                      ))}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
          <Separator className="my-8 bg-[#282929]" />
          <AboutInfo />
          <Separator className="my-8 bg-[#282929]" />
          <Amentities />
          <Separator className="my-8 bg-[#282929]" />
          <RatingReview />
        </div>

        {/* Right Column - Booking Card */}
        <div className="lg:col-span-2">
          <div className="sticky top-6 ">
            <BookingSide />
          </div>
        </div>
      </div>
      <Separator className="my-8 bg-[#282929]" />

      <QuickMap />

      <Separator className="my-8 bg-[#282929]" />
      <div>
        <div className="w-full flex flex-col gap-2 justify-center items-center text-center">
          <h3 className="text-white text-[22px] leading-[26px] pb-2 font-medium">
            Player Favorite
          </h3>
          <p className="text-base tracking-wide text-[#6A6A6A]">
            This pitch is a player favorite based on
            <br /> ratings, reviews, and reliability
          </p>
        </div>
        <div className="grid grid-cols-3 mt-8 gap-x-10 gap-y-5">
          {Array.from({ length: 9 }).map((_, index) => (
            <CommentPlayers key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
