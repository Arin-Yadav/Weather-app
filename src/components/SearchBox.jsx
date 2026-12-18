import axios from "axios";
import { images } from "../assets/images";
import { LoaderCircle, MapPin, Search } from "lucide-react";
import { useState } from "react";

const SearchBox = ({ inputSearch, setInputSearch, setWeatherData }) => {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const allIcons = {
    "01d": `${images.clear}`,
    "01n": `${images.clear}`,
    "02d": `${images.cloud}`,
    "02n": `${images.cloud}`,
    "03d": `${images.cloud}`,
    "03n": `${images.cloud}`,
    "04d": `${images.cloud}`,
    "04n": `${images.cloud}`,
    "09d": `${images.rain}`,
    "09n": `${images.rain}`,
    "10d": `${images.rain}`,
    "10n": `${images.rain}`,
    "13d": `${images.snow}`,
    "13n": `${images.snow}`,
    "50d": `${images.mist}`,
    "50n": `${images.mist}`,
  };

  const search = async () => {
    if (isLoading) return;

    const city = inputSearch.trim();
    if (!city) {
      setError("Please enter a city name.");
      return;
    }

    setError("");
    setIsLoading(true);
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${
        import.meta.env.VITE_API_KEY
      }`;
      const response = await axios.get(url);

      const icon = allIcons[response.data.weather[0].icon] || `${images.clear}`;

      setWeatherData({
        humidity: response.data.main.humidity,
        temp: Math.floor(response.data.main.temp),
        location: response.data.name,
        icon: icon,
        description: response.data.weather[0].description,
        wind: (response.data.wind.speed * 3.6).toFixed(1), // km/h
        pressure: response.data.main.pressure,
        visibility: (response.data.visibility / 1000).toFixed(1), // km
        sunrise: new Date(response.data.sys.sunrise * 1000).toLocaleTimeString(
          [],
          { hour: "2-digit", minute: "2-digit" },
        ),
        sunset: new Date(response.data.sys.sunset * 1000).toLocaleTimeString(
          [],
          { hour: "2-digit", minute: "2-digit" },
        ),
        country: response.data.sys.country,
      });
      setInputSearch("");
    } catch (err) {
      const status = err?.response?.status;
      setWeatherData(null);

      switch (status) {
        case 404:
          setError("City not found.");
          break;

        case 401:
          setError("API authentication failed.");
          break;

        case 429:
          setError("Too many requests. Please try later.");
          break;

        default:
          setError(
            err?.response
              ? "Unable to retrieve weather. Please try again."
              : "Network error. Check your connection and try again.",
          );
          break;
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    setInputSearch(e.target.value);
    setError("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      search();
    }
  };

  return (
    <div className="flex flex-col w-full">
      <div className="mx-auto flex w-full items-center gap-2 rounded-2xl border border-[#CBD5E1] bg-white p-1.5 pl-3 shadow-[0_12px_30px_rgba(15,23,42,0.07)] transition focus-within:border-[#2563EB] sm:gap-3 sm:p-2 sm:pl-4">
        <MapPin aria-hidden="true" className="hidden h-5 w-5 shrink-0 text-[#2563EB] min-[380px]:block" />
        <input
          type="text"
          placeholder="Search a city..."
          aria-label="City name"
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none sm:text-base"
          value={inputSearch}
          onChange={handleSearch}
        />
        <button
          type="button"
          onClick={search}
          disabled={isLoading}
          aria-label={isLoading ? "Searching weather" : "Search weather"}
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer disabled:cursor-wait disabled:opacity-70 sm:size-auto sm:px-4 sm:py-2.5">
          {isLoading ? (
            <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : (
            <Search aria-hidden="true" className="h-4 w-4" />
          )}
          <span className="hidden sm:inline pl-1">{isLoading ? "Searching" : "Search"}</span>
        </button>
      </div>

      {error ? (
        <div role="alert" className="mt-3 text-center text-sm text-rose-300">
          {error}
        </div>
      ) : null}
    </div>
  );
};

export default SearchBox;
