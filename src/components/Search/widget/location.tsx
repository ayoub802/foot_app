import { DEFAULT_SUGGESTIONS } from "@/constant";
import { X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import SuggestionList from "./suggestion_list";

const DestinationSelect = () => {
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const [input, setInput] = useState("");
  const [selectedPlace, setSelectedPlace] =
    useState<google.maps.places.PlaceResult | null>(null);
  const autocompleteServiceRef =
    useRef<google.maps.places.AutocompleteService | null>(null);
  const placesServiceRef = useRef<google.maps.places.PlacesService | null>(
    null
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.google) {
      autocompleteServiceRef.current =
        new window.google.maps.places.AutocompleteService();
    }
  }, []);

  useEffect(() => {
    if (input.length > 0 && autocompleteServiceRef.current) {
      autocompleteServiceRef.current.getPlacePredictions(
        {
          input,
          componentRestrictions: { country: "ma" },
          types: ["geocode"],
        },
        (predictions, status) => {
          if (status === "OK" && predictions) {
            setSuggestions(predictions);
          } else {
            setSuggestions([]);
          }
        }
      );
    } else if (showDropdown) {
      setSuggestions(DEFAULT_SUGGESTIONS);
    }
  }, [input, showDropdown]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  const fetchPlaceDetails = (placeId: string) => {
    if (!placesServiceRef.current) {
      const dummyDiv = document.createElement("div");
      placesServiceRef.current = new window.google.maps.places.PlacesService(
        dummyDiv
      );
    }

    placesServiceRef.current.getDetails(
      {
        placeId,
        fields: ["name", "geometry", "place_id", "formatted_address"],
      },
      (place, status) => {
        if (status === "OK" && place) {
          setSelectedPlace(place);
          setInput(place.formatted_address || "");
          setSuggestions([]);
          setShowDropdown(false); // ✅ close the dropdown
        }
      }
    );
  };

  const clearSearch = () => {
    setInput("");
    setSelectedPlace(null);
    setSuggestions(DEFAULT_SUGGESTIONS);
    inputRef.current?.focus();
    setShowDropdown(true); // re-open dropdown
  };

  const handleFocus = () => {
    setShowDropdown(true);
    if (input === "") setSuggestions(DEFAULT_SUGGESTIONS);
  };

  const handleSuggestionClick = (suggestion: any) => {
    if (suggestion.place_id) {
      fetchPlaceDetails(suggestion.place_id);
    } else {
      setInput(suggestion.label);
      setSelectedPlace(null);
      setShowDropdown(false);
    }
  };
  return (
    <div className="relative w-full" ref={modalRef}>
      <div className="flex items-center gap-3">
        <div className="flex-1 relative pl-3">
          <label className="text-white text-sm block cursor-pointer">
            Where
          </label>
          <div className="flex justify-between items-center ">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onFocus={handleFocus}
              onChange={(e) => setInput(e.target.value)}
              //   onBlur={() => setShowDropdown(false)}
              placeholder="Search for a destination"
              className="w-full bg-transparent text-white placeholder-gray-400 outline-none text-xs py-1 "
            />
            {input && (
              <button
                onClick={clearSearch}
                className=" text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
      {showDropdown && suggestions.length > 0 && (
        <SuggestionList
          suggestions={suggestions}
          handleSuggestionClick={handleSuggestionClick}
        />
      )}
    </div>
  );
};

export default DestinationSelect;
