import Lottie from "lottie-react";
import React from "react";
import GardenLottie from "../assets/GardernLottie.json";

const GardernPress = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 bg-green-300 rounded-2xl shadow-md mb-30">
      <div className="md:w-1/2 text-center md:text-left ml-5">
        <h1 className="text-5xl font-bold text-green-800">Welcome to Gardener Press</h1>
        <p className="mt-5 text-gray-700">
          Welcome to our landscaping design and construction company! We are
          dedicated to creating beautiful and functional outdoor spaces that
          meet the unique needs of each of our clients. Here are six key points
          that set us apart:
        </p>
      </div>

      <div className="md:w-1/2 flex justify-center">
        <Lottie
          animationData={GardenLottie}
          className="w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
        />
      </div>
    </div>
  );
};

export default GardernPress;
