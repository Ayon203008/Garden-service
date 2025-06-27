import React from "react";

const ShareGardenTips = () => {
  const handleSubmitForm = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form)
    const newFormData = Object.fromEntries(formData.entries())
    fetch('https://garden-server-xi.vercel.app/gardentips',{
        method:"POST",
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(newFormData)
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.insertedId){
            alert('data added successfully')
        }
    })

  };

  return (
    <div>
      <div className="hero bg-base-200 min-h-screen w-full">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form onSubmit={handleSubmitForm} className="card-body">
            <h1 className="text-4xl text-center font-bold">
              Share a Garden Tip!{" "}
            </h1>

            <label className="label">Title name</label>
            <input
              type="text"
              className="input"
              placeholder="title"
              name="title"
            />

            <select
              className="select select-primary"
              name="difficulty"
              defaultValue=""
            >
              <option disabled value="">
                Difficulty level
              </option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>

            <label className="label">Description</label>
            <input
              type="text"
              className="input"
              placeholder="Description"
              name="description"
            />

            <select
              className="select select-primary"
              name="category"
              defaultValue=""
            >
              <option disabled value="">
                Category
              </option>
              <option>Composting</option>
              <option>Plant Care</option>
              <option>Vertical Gardening</option>
            </select>

            <select className="select select-primary"name="availability" defaultValue="">
              <option disabled value="">
                Availability
              </option>
              <option>Public</option>
              <option>Hidden</option>
            </select>

            <label className="label">Plant type</label>
            <input
              type="text"
              className="input"
              placeholder="plant"
              name="plant"
            />

            <label className="label">Image url</label>
            <input
              type="url"
              className="input"
              placeholder="Image url"
              name="photo"
            />

            <label className="label">User name</label>
            <input
              type="text"
              className="input"
              placeholder="name"
              name="name"
            />

            <label className="label">Email Address</label>
            <input
              type="email"
              className="input"
              placeholder="email"
              name="email"
            />

            <button className="btn btn-neutral mt-4">Submit now</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ShareGardenTips;
