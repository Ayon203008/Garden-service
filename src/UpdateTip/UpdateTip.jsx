import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Swal from "sweetalert2";

const UpdateTip = () => {
  const [tip, setTip] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    fetch(`https://garden-server-xi.vercel.app/gardentips/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTip(data);
        setLoading(false);
      });
  }, [id]);

  const handleupdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedTip = {
      title: form.title.value,
      status: form.status.value,
      category: form.category.value,
    };

    fetch(`https://garden-server-xi.vercel.app/gardentips/${id}`, {
      method: "PUT", // Fixed syntax here: method should be a key-value pair with colon
      headers: {
        "Content-Type": "application/json", // Fixed syntax here: key-value pair, and correct header capitalization
      },
      body: JSON.stringify(updatedTip),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end", // Fixed quotes and colon
            icon: "success",     // Fixed quotes and colon
            title: "Your work has been saved", // Fixed quotes and colon
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <form onSubmit={handleupdate} className="space-y-4">
        <input
          name="title"
          defaultValue={tip.title}
          placeholder="Title"
          className="input input-bordered w-full"
          required
        />
        <select
          name="status"
          defaultValue={tip.status}
          className="select select-bordered w-full"
        >
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
        <input
          name="category"
          defaultValue={tip.category}
          placeholder="Category"
          className="input input-bordered w-full"
          required
        />
        <button type="submit" className="btn btn-primary w-full">
          Update Tip
        </button>
      </form>
    </div>
  );
};

export default UpdateTip;
