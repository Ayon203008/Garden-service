import React from "react";

const Teams = () => {
  return (
    <div className="mt-40 mb-40">
      <h1 className="text-5xl font-bold mb-30">Meet with our dedicated team members</h1>
      <div className="grid lg:grid-cols-3 md:grid-cols-2">



        <div className="card bg-base-100 w-96 shadow-sm border-2 gap-2">
          <figure>
            <img
              src="https://i.ibb.co/mWGJ2tj/jay-mullings-h-Ve-Izj-Z2-Sl-E-unsplash.jpg"
            
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title text-2xl"> DJ khalid</h2>
            <p>
              Herbal & Organic Garden Specialist
            </p>
            <div className="card-actions justify-end">
              
            </div>
          </div>
        </div>





        <div className="card bg-base-100 w-96 shadow-sm border-2 gap-2">
          <figure>
            <img
              src="https://i.ibb.co/MkCc0H0K/taras-chernus-7y-Kh-UCk-Gz-GM-unsplash.jpg"
            
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title text-2xl">Sam Jackson</h2>
            <p>
             Gardening Coach & Community Tip Sharer
            </p>
            <div className="card-actions justify-end">
              
            </div>
          </div>
        </div>





        <div className="card bg-base-100 w-96 shadow-sm border-2 gap-2">
          <figure>
            <img
              src="https://i.ibb.co/8LQ6K62N/nasro-azaizia-ala-Z5-Gv-Fj8-unsplash.jpg"
              
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title text-2xl">Will Smith</h2>
            <p>
              Spreading Green Love One Plant at a Time
            </p>
            <div className="card-actions justify-end"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Teams;
