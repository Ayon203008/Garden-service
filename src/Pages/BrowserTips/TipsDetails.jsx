import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const TipsDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [tip, setTip] = useState(null);

  useEffect(() => {
    fetch(`https://garden-server-xi.vercel.app/gardentips/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTip(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-10">
        <h1 className="text-xl font-semibold animate-pulse">Loading Tip Details...</h1>
      </div>
    );
  }


  return (
    <div className="max-w-5xl mx-auto mt-20 p-6 bg-white shadow-lg rounded-xl flex flex-col md:flex-row items-center gap-10 mb-30">
      {/* Image */}
      <div className="md:w-1/2">
        <img
          src={tip.photo}
          alt={tip.title}
          className="w-full max-w-sm rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Details */}
      <div className="md:w-1/2 space-y-4">
        <h1 className="text-3xl font-bold text-green-700">{tip.title}</h1>
        <p className="text-gray-700"><span className="font-semibold">Name:</span> {tip.name}</p>
        <p className="text-gray-700"><span className="font-semibold">Email:</span> {tip.email}</p>
        <p className="text-gray-700"><span className="font-semibold">Category:</span> {tip.category}</p>
        <p className="text-gray-700"><span className="font-semibold">Plant:</span> {tip.plant}</p>
        <p className="text-gray-700"><span className="font-semibold">Difficulty:</span> {tip.difficulty}</p>
        <p className="text-gray-700"><span className="font-semibold">Availability:</span> {tip.availability}</p>
        <p className="text-gray-800"><span className="font-semibold">Description:</span> {tip.description}</p>
      </div>
    </div>
  );
};

export default TipsDetails;
