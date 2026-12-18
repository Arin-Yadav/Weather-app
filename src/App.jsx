import { useState } from "react";
import { CloudSun } from "lucide-react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";

const App = () => {
  const [inputSearch, setInputSearch] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  return (
    <main className="app-shell min-h-screen w-full px-2 py-4 text-[#0F172A] xs:px-4 sm:px-6 sm:py-10 lg:py-14">
      <div className="mx-auto w-full max-w-xl animate-fadeIn">
        <section className="glass-panel relative overflow-hidden rounded-[28px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-blue-50/70 to-transparent"
          />

          <header className="relative flex items-center justify-between px-5 pb-5 pt-6 sm:px-9 sm:pb-6 sm:pt-7">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-100 bg-white shadow-[0_10px_25px_rgba(37,99,235,0.12)]">
                <CloudSun
                  aria-hidden="true"
                  className="h-6 w-6 text-[#2563EB]"
                />
              </div>
              <div>
                <p className="text-xl font-bold tracking-tight text-[#0F172A]">
                  Atmos
                </p>
                <p className="mt-0.5 text-[11px] font-semibold tracking-[0.16em] text-[#64748B] uppercase">
                  Weather, made clear
                </p>
              </div>
            </div>
            {/* <div className="hidden items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-2 text-xs font-medium text-[#64748B] shadow-sm sm:flex">
              <span className="h-2 w-2 rounded-full bg-[#2563EB] shadow-[0_0_0_4px_rgba(37,99,235,0.10)]" />
              Live forecast
            </div> */}
          </header>

          <div className="relative px-5 pt-5 sm:px-9">
            {/* <div className="mb-5">
              <p className="text-xs font-bold tracking-[0.18em] text-[#2563EB] uppercase">
                Local forecast
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                How's the weather today?
              </h1>
            </div> */}

            <SearchBox
              inputSearch={inputSearch}
              setInputSearch={setInputSearch}
              setWeatherData={setWeatherData}
            />
          </div>
          {weatherData ? (
            <WeatherCard weatherData={weatherData} />
          ) : (
            <div className="mx-5 mb-5 mt-6 flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-3xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-5 py-8 text-center sm:mx-9 sm:mb-9 sm:mt-7">
              <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-[#2563EB]">
                <div className="absolute inset-2 rounded-full border border-blue-100" />
                <CloudSun aria-hidden="true" className="relative h-10 w-10" />
              </div>
              <h2 className="text-base font-bold text-[#0F172A]">
                Your weather starts here
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#64748B]">
                Search for a city to see the temperature, conditions, and
                today's key details.
              </p>
            </div>
          )}
        </section>

        <footer className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-[#64748B]">
          <span className="h-px w-8 bg-[#CBD5E1]" />
          Current conditions powered by OpenWeather
          <span className="h-px w-8 bg-[#CBD5E1]" />
        </footer>
      </div>
    </main>
  );
};

export default App;
