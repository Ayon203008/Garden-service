import React from "react";

const ExploreGardenCard = ({ g }) => {
  return (
    <div>
      <div className="card bg-base-100 w-96 border-2 p-5 shadow-sm">
        <figure>
          <img src={g.photo} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {g.name}
            <div className="badge badge-secondary">{g.status}</div>
          </h2>
          <p>Email: {g.email}</p>
          <p>Experience : {g.experience}</p>
          <p>Location : {g.location}</p>
          <p>SharedTips : {g.totalSharedTips}</p>
          
          <div className="card-actions justify-end">
            <div className="badge badge-outline">Gender : {g.gender}</div>
            <div className="badge badge-outline">Age : {g.age}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreGardenCard;
