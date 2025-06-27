import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import ExploreGardenCard from "./ExploreGardenCard";
import { Suspense } from "react";

const ExploreGarden = () => {

  const [gardener,setgardener]=useState([])



  useEffect(()=>{
    fetch('https://garden-server-xi.vercel.app/gardener')
    .then(res=>res.json())
    .then(data=>{
      setgardener(data)
     
    })
  },[])
  return (
    <div className="grid grid-cols-3 mt-20 gap-10 mb-20">
      {
        gardener.map(g=><ExploreGardenCard key={g._id} g={g}> </ExploreGardenCard>)
      }
    </div>
  );
};

export default ExploreGarden;
