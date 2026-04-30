import React from "react";

const PitchGallery = ({ images }: any) => {
  const mainImage = images[0];
  const rightImages = images.slice(1, 5);

  return (
    <div className="grid grid-cols-2 gap-2 h-[500px] overflow-hidden rounded-2xl">
      <div className="col-span-1 row-span-2">
        <img
          src={mainImage.img}
          alt="Main pitch"
          className="w-full h-full object-cover rounded-l-2xl hover:brightness-110 transition-all duration-300"
        />
      </div>

      <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full">
        {rightImages.map((item: any, index: any) => (
          <div key={item.id} className="relative h-64 group">
            <img
              src={item.img}
              loading="lazy"
              alt={`Pitch ${index + 2}`}
              className={`w-full h-full object-cover hover:brightness-110 transition-all duration-300 ${
                index === 3 ? "rounded-br-2xl" : ""
              }`}
            />

            {index === 3 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-sm font-medium cursor-pointer hover:bg-black/50 transition-all duration-300 rounded-br-2xl">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Show all photos
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PitchGallery;
