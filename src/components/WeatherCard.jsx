import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Gauge,
  MapPin,
  Sunrise,
  Sunset,
  Wind,
  Droplets,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WeatherCard = ({ weatherData }) => {
  const metricsRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const metrics = [
    {
      label: "Humidity",
      value: `${weatherData.humidity}%`,
      icon: Droplets,
    },
    {
      label: "Wind",
      value: `${weatherData.wind} km/h`,
      icon: Wind,
    },
    {
      label: "Pressure",
      value: `${weatherData.pressure} hPa`,
      icon: Gauge,
    },
    {
      label: "Visibility",
      value: `${weatherData.visibility} km`,
      icon: Eye,
    },
    {
      label: "Sunrise",
      value: weatherData.sunrise,
      icon: Sunrise,
    },
    {
      label: "Sunset",
      value: weatherData.sunset,
      icon: Sunset,
    },
  ];

  useEffect(() => {
    const slider = metricsRef.current;
    if (!slider) return;

    const updateScrollButtons = () => {
      setCanScrollLeft(slider.scrollLeft > 2);
      setCanScrollRight(
        slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 2,
      );
    };

    updateScrollButtons();
    slider.addEventListener("scroll", updateScrollButtons);
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      slider.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [metrics.length]);

  const scrollMetrics = (direction) => {
    const slider = metricsRef.current;
    if (!slider) return;

    const firstCard = slider.firstElementChild;
    const cardWidth = firstCard?.getBoundingClientRect().width || 220;
    const gap = 12;

    slider.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <div className="px-3 pb-4 pt-5 sm:px-9 sm:pb-9 sm:pt-8">
      <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-linear-to-br from-blue-50 via-white to-amber-50 p-4 shadow-[0_16px_40px_rgba(37,99,235,0.08)] sm:rounded-3xl sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-amber-200/30 blur-3xl"
        />
        <div className="relative flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:gap-5 sm:text-left">
          <div className="order-2 sm:order-1">
            <p className="mb-2 flex items-center justify-center gap-2 text-sm font-medium text-[#64748B] sm:justify-start">
              <MapPin aria-hidden="true" className="h-4 w-4 text-[#2563EB]" />
              {weatherData.location}, {weatherData.country}
            </p>
            {/* <p className="text-sm capitalize text-slate-400">
              {weatherData.description}
            </p> */}
            <p className="mt-1 text-5xl font-light leading-none tracking-[-0.07em] text-[#0F172A] min-[380px]:text-6xl sm:text-8xl">
              {weatherData.temp}
              <span className="ml-1 align-top text-xl font-normal text-[#F59E0B] min-[380px]:text-2xl sm:text-3xl">
                ° C
              </span>
            </p>
            <p className="mt-5 text-xs font-medium tracking-[0.16em] text-[#64748B] uppercase">
              {weatherData.description}
            </p>
          </div>

          <img
            src={weatherData.icon}
            alt={weatherData.description}
            className="order-1 h-24 w-24 object-contain drop-shadow-[0_12px_30px_rgba(37,99,235,0.18)] min-[380px]:h-28 min-[380px]:w-28 sm:order-2 sm:h-40 sm:w-40"
          />
        </div>
      </section>

      <section className="mt-6" aria-label="Weather details">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#0F172A]">
            Current details
          </h2>
          <div className="flex items-center gap-2">
            {/* <span className="hidden text-xs text-[#64748B] min-[380px]:inline">
              Live conditions
            </span> */}
            <button
              type="button"
              onClick={() => scrollMetrics(-1)}
              disabled={!canScrollLeft}
              aria-label="Previous weather details"
              className="flex h-9 w-9 items-center justify-center rounded-xl cursor-pointer border border-[#CBD5E1] bg-white text-[#2563EB] shadow-sm transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-40">
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMetrics(1)}
              disabled={!canScrollRight}
              aria-label="Next weather details"
              className="flex h-9 w-9 items-center justify-center cursor-pointer rounded-xl border border-[#CBD5E1] bg-white text-[#2563EB] shadow-sm transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-40">
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          ref={metricsRef}
          className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth py-4"
          tabIndex="0"
          aria-label="Scrollable weather detail cards">
          {metrics.map((metric) => {
            const Icon = metric.icon;

            return (
              <div
                key={metric.label}
                className="group flex w-[68vw] max-w-55 shrink-0 snap-start cursor-pointer items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_24px_rgba(37,99,235,0.08)] sm:w-47.5 sm:p-4 lg:w-55">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] transition group-hover:bg-[#2563EB] group-hover:text-white">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#64748B]">{metric.label}</p>
                  <p className="mt-1 truncate text-sm font-bold tracking-tight text-[#0F172A] sm:text-base">
                    {metric.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default WeatherCard;
