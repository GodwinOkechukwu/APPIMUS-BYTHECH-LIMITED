"use client";
import { useRouter } from "next/navigation";
import human from "../../../../public/images/human.png";
import ps5 from "../../../../public/images/ps5.png";
import lenovo from "../../../../public/images/lenovo.png";
import cpu from "../../../../public/images/cpu.png";
import mobile from "../../../../public/images/mobile.png";
import ipad from "../../../../public/images/ipad.png";
import speaker from "../../../../public/images/speaker.png";
import earpod from "../../../../public/images/earpod.png";
import desktop from "../../../../public/images/desktop.png";
import Picture from "@src/components/picture/Picture";

const MachineMaintenance = () => {
  const router = useRouter();
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 font-poppins">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* 1. Business Card - Blue (Large) */}
        <div className="lg:col-span-3 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 relative overflow-hidden min-h-[320px] group">
          <div className="relative z-10 max-w-md">
            <h2 className="text-white text-3xl font-bold mb-4">
              One Of Denmark's Best Business Departments
            </h2>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">
              As a business customer, you have the opportunity to purchase via
              EAN number, next-day delivery, credit options/invoice,
              dropshipping, and more.
            </p>
            <button className="flex items-center gap-2 text-white font-semibold text-sm hover:underline">
              Register Your Business Today
              <span className="bg-white text-blue-600 rounded-full p-1 leading-none">
                →
              </span>
            </button>
          </div>
          <Picture
            src={human}
            alt="Support representative"
            className="absolute right-0 bottom-0 h-[90%] object-contain pointer-events-none group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* 2. Mobiles & Tablets - Orange */}
        <div className="lg:col-span-2 bg-[#FFAB2D] rounded-2xl p-8 flex flex-col justify-between group overflow-hidden min-h-[380px] font-poppins relative">
          {/* 1. Static Header: Title and Button are spaced-between and z-indexed */}
          <div className="flex justify-between items-start z-20 relative">
            <h2 className="text-brand-navy text-2xl font-bold leading-tight">
              Mobiles <br /> & Tablets
            </h2>
            <button className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-navy bg-white/20 hover:bg-white/40 px-3 py-1.5 rounded-full transition-colors whitespace-nowrap">
              Explore Our Selection
              <span className="bg-white rounded-full p-1 shadow-sm leading-none">
                →
              </span>
            </button>
          </div>

          {/* 2. Composed Products Container (Absolute Positioning) */}
          <div className="absolute inset-0 z-10 w-full h-full p-8 pt-20">
            <div className="relative w-full h-full flex items-end">
              {/* iPads Stacked Group Shot (Bottom-Left) */}
              <div className="absolute left-0 bottom-0 w-[42%] transform group-hover:-translate-y-2 group-hover:-rotate-1 transition-transform duration-500">
                <Picture
                  src={ipad}
                  alt="Stacked iPads Group"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Phones & Gadgets Group Shot (Center-Right/Top) */}
              <div className="absolute right-0 bottom-0 w-[55%] h-full flex items-center justify-end transform group-hover:-translate-y-2 group-hover:rotate-1 transition-transform duration-500 delay-100">
                <Picture
                  src={mobile}
                  alt="Samsung Phones and Accessories Group"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Desktop PCs - Green */}
        <div className="lg:col-span-2 bg-[#2DFF81] rounded-2xl p-8 flex flex-col justify-between group overflow-hidden">
          <div className="flex justify-between items-start">
            <h2 className="text-brand-navy text-2xl font-bold">Desktop PCs</h2>
            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy">
              Explore Our Selection
              <span className="bg-white rounded-full p-1">→</span>
            </button>
          </div>
          <div className="flex flex-col md:flex-row">
            <div className=" mt-8">
              <Picture
                src={lenovo}
                alt="Desktop PCs"
                className="w-full h-auto object-contain transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className=" mt-8">
              <Picture
                src={cpu}
                alt="Desktop PCs"
                className="w-full h-auto object-contain transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className=" mt-8">
              <Picture
                src={desktop}
                alt="Desktop PCs"
                className="w-full h-auto object-contain transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* 4. Gaming Setup - Navy/Dark */}
        <div className="lg:col-span-3 bg-[#001834] rounded-2xl p-8 relative overflow-hidden group">
          {/* Subtle background pattern (PlayStation icons style) */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="grid grid-cols-6 gap-4 p-4 text-white text-2xl">
              {/* You could use an SVG pattern here */}
              <span>×</span>
              <span>○</span>
              <span>□</span>
              <span>△</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="md:w-1/2">
              <h2 className="text-white text-3xl font-bold mb-4">
                Everything For{" "}
                <span className="text-purple-400">Your Gaming</span> Setup
              </h2>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Do you need to upgrade your gaming gear? We have one of
                Denmark's largest selections of PC parts, consoles, and gaming
                equipment.
              </p>
              <button className="flex items-center gap-2 text-white font-semibold text-sm">
                Upgrade Your Gaming Experience
                <span className="bg-white text-brand-navy rounded-full p-1">
                  →
                </span>
              </button>
            </div>

            <div className="md:w-[25%] relative">
              <Picture
                src={speaker}
                alt="Gaming gear"
                className="w-full h-auto object-contain transform group-hover:rotate-2 transition-transform duration-500"
              />
            </div>
            <div className="md:w-[25%] relative">
              <Picture
                src={ps5}
                alt="Gaming gear"
                className="w-full h-auto object-contain transform group-hover:rotate-2 transition-transform duration-500"
              />
            </div>
            <div className="md:w-[25%] relative">
              <Picture
                src={earpod}
                alt="Gaming gear"
                className="w-full h-auto object-contain transform group-hover:rotate-2 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MachineMaintenance;
