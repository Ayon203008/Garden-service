import React from 'react';
import { GiPlantWatering, GiGardeningShears, GiCactusPot } from "react-icons/gi";
import { LuFence } from "react-icons/lu";
import { SiLighthouse } from "react-icons/si";
import { PiPaintBrushHouseholdFill } from "react-icons/pi";

const OurServices = () => {
  return (
    <div className="mt-20">
      <div
        className="mt-20 bg-cover p-20 bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://i.ibb.co/JW0XxQwh/raquel-pedrotti-s84wh6ipibk-unsplash.jpg')",
          opacity: 0.9,
        }}
      >
        <div className="bg-opacity-100 font-bold">
          <h1 className="text-5xl mb-20 font-semibold">Our awesome services</h1>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10 rounded-2xl">
            {/* Water Features */}
            <div className="p-5 border-2 rounded-2xl shadow-2xl">
              <div className="flex gap-5 items-center">
                <GiPlantWatering size={60} />
                <div>
                  <h1 className="text-3xl mb-2">Water features</h1>
                  <p>Design and construction of water features such as fountains, ponds, ...</p>
                </div>
              </div>
            </div>

            {/* Turf Management */}
            <div className="p-5 border-2 rounded-2xl shadow-2xl">
              <div className="flex gap-5 items-center">
                <GiGardeningShears size={60} />
                <div>
                  <h1 className="text-3xl mb-2">Turf management</h1>
                  <p>Services to maintain the health and appearance of turf, including ...</p>
                </div>
              </div>
            </div>

            {/* Pest Control */}
            <div className="p-5 border-2 rounded-2xl shadow-2xl">
              <div className="flex gap-5 items-center">
                <GiCactusPot size={60} />
                <div>
                  <h1 className="text-3xl mb-2">Pest control</h1>
                  <p>Services to control pests such as insects and rodents that ...</p>
                </div>
              </div>
            </div>

            {/* Fence */}
            <div className="p-5 border-2 rounded-2xl shadow-2xl">
              <div className="flex gap-5 items-center">
                <LuFence size={60} />
                <div>
                  <h1 className="text-3xl mb-2">Fence Installation</h1>
                  <p>Design and construction of fences and barriers for your garden ...</p>
                </div>
              </div>
            </div>

            {/* Snow Removal */}
            <div className="p-5 border-2 rounded-2xl shadow-2xl">
              <div className="flex gap-5 items-center">
                <PiPaintBrushHouseholdFill size={60} />
                <div>
                  <h1 className="text-3xl mb-2">Snow removal</h1>
                  <p>Services to remove snow and ice from sidewalks, driveways, and ...</p>
                </div>
              </div>
            </div>

            {/* Landscape Accents */}
            <div className="p-5 border-2 rounded-2xl shadow-2xl">
              <div className="flex gap-5 items-center">
                <SiLighthouse size={60} />
                <div>
                  <h1 className="text-3xl mb-2">Landscape accents</h1>
                  <p>Installation of decorative elements such as sculptures, bird baths, and ...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
