"use client";
import React, { useState } from "react";
import Picture from "../picture/Picture";
import { useRouter } from "next/navigation";
import { FaTruckFast } from "react-icons/fa6";
import { BsArrowRight } from "react-icons/bs";
import computer from "../../../public/images/computer.png";
import remote from "../../../public/images/remote.png";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { BsFillHandThumbsUpFill } from "react-icons/bs";
import { TiMessages } from "react-icons/ti";



const AllCategorySection = () => {
  const [isPrivate, setIsPrivate] = useState(true);
  const router = useRouter();

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 py-8 mt-[-50px] ">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex bg-gray-100 p-1 rounded-md transition-all">
            <button
              onClick={() => setIsPrivate(false)}
              className={`px-6 py-2 text-sm font-medium rounded-md transition-all ${
                !isPrivate ? "bg-white text-shop shadow-sm" : "text-gray-500"
              }`}
            >
              Business
            </button>
            <button
              onClick={() => setIsPrivate(true)}
              className={`px-6 py-2 text-sm font-medium rounded-md transition-all ${
                isPrivate ? "bg-shop text-white shadow-sm" : "text-gray-500"
              }`}
            >
              Private
            </button>
          </div>

          <button className="text-sm bg-[#F1F5FB] font-medium text-gray-600 hover:text-shop flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-full transition-colors">
            Discounted items in our outlet
            <span className="text-lg">→</span>
          </button>
        </div>

        {/* --- Main Hero Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Dark Left Section */}
          <div className="lg:col-span-2 bg-[#0a192f] rounded-2xl overflow-hidden flex flex-col md:flex-row relative min-h-[400px]">
            <div className="p-8 md:p-12 flex flex-col justify-center z-10 md:w-[40%]">
              <h1 className="text-3xl md:text-3xl font-bold text-white mb-6 leading-tight">
                Wide Range Of Products From Us
              </h1>
              <p className="text-gray-400 mb-8 max-w-sm">
                we are known for our robust networking solutions for both
                consumers and businesses
              </p>
              <button className="bg-shop hover:bg-shop/90 text-white px-8 py-3 rounded-lg w-fit font-semibold transition-all">
                View The Full Range
              </button>
            </div>

            {/* Image Container */}
            <div className="relative md:w-[60%] h-[343px] md:h-auto p-4 flex items-center justify-center">
              <div className=" p-2 w-full h-full flex items-center justify-center bg-[#001834]/10 backdrop-blur-sm">
                <Picture
                  src={computer}
                  alt="Quality Accessories"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Blue Right Section */}
          <div className="bg-shop rounded-2xl p-8 flex flex-col justify-between text-white relative overflow-hidden group">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                Google Chromecast with Google TV 4K
              </h2>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="bg-white/10 border border-white/20 rounded-xl p-4 w-full aspect-square flex items-center justify-center mb-4">
                <Picture
                  src={remote}
                  alt="remote"
                  className="object-contain w-4/5 transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="w-full flex justify-between items-end">
                <div>
                  <p className="text-3xl font-bold mt-2">£551.00</p>
                </div>
                <button className="bg-white text-shop p-3 rounded-full shadow-lg hover:bg-blue-50 transition-colors">
                  {/* <ArrowRightIcon className="w-6 h-6" /> */}
                  <BsArrowRight />
                </button>
              </div>
            </div>

            {/* Abstract circular pattern background */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 border-[20px] border-white/10 rounded-full" />
          </div>
        </div>
      </section>
      <section className="relative py-20  bg-[#FFFFFF]">
        {/* Background image */}

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-6 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="p-3">
              <div className="w-14 h-14 flex items-center justify-center bg-[#F1F5FB] rounded-xl mb-4">
                
                <HiOutlineShoppingBag className="w-6 h-6" color="blue"/>
              </div>
              <h2 className="font-bold">Huge product range</h2>
              <p className="text-gray-700 leading-relaxed text-sm">
                25,000 items in our core range 8,000 items in stock
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-3">
              <div className="w-14 h-14 flex items-center justify-center bg-[#F1F5FB] rounded-xl mb-4">
                <FaTruckFast className="w-6 h-6" color="blue" />
              </div>
              <h2 className="font-bold">Fast delivery</h2>
              <p className="text-gray-700 leading-relaxed text-sm">
                Order by 09:06:14 for in-stock items, and expect your order to
                be dispatched today.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-3 ">
              <div className="w-14 h-14 flex items-center justify-center bg-[#F1F5FB] rounded-xl mb-4">
                <BsFillHandThumbsUpFill className="w-6 h-6" color="blue" />
              </div>
              <h2 className="font-bold">
                We have the best customers in Denmark
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm">
                Our customers' satisfaction is our top priority. Just look at
                our Trustscore of 4.5
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-3">
              <div className="w-14 h-14 flex items-center justify-center bg-[#F1F5FB] rounded-xl mb-4">
                <TiMessages className="w-6 h-6" color="blue" />
              </div>
              <h2 className="font-bold">Customer service 9am-5pm</h2>
              <p className="text-gray-700 leading-relaxed text-sm">
                Customer service is live on chat Monday to Friday from 9am to
                5pm
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AllCategorySection;
