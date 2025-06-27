import React from "react";

const Garden = ({ g }) => {
  const { specialty, photo,location,email, status, name } = g;

  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm border-2 p-5">
        <figure>
          <img
            src={photo}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {name}
            <div className="badge badge-secondary">{status}</div>
          </h2>
          <p>
           Speciality : {specialty}
          </p>
          <p>
           Location : {location}
        </p>
          <p>
           Email: {email}
          </p>
          <div className="card-actions justify-end">
         
          </div>
        </div>
      </div>
    </div>
  );
};

export default Garden;
