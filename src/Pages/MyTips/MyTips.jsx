import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { MdDeleteSweep } from "react-icons/md";
import Swal from "sweetalert2";
import { LuArrowBigUpDash } from "react-icons/lu";
import { NavLink } from "react-router";  

const MyTips = () => {
  const { user } = useContext(AuthContext);
  const [tips, setTip] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return; 
    fetch(`https://garden-server-xi.vercel.app/gardentips?email=${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        setTip(data);
        setLoading(false);
      })
      .catch(() => setLoading(false)); // Handle fetch error gracefully
  }, [user?.email]);

  const handledeleteData = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://garden-server-xi.vercel.app/gardentips/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your tip has been deleted.", "success");
              const remainingData = tips.filter((tip) => tip._id !== id);
              setTip(remainingData);
            }
          });
      }
    });
  };

  return (
    <div className="overflow-x-auto p-4">
      <h1 className="text-6xl font-semibold mb-4 text-center">My Garden Tips</h1>
      <table className="table w-full">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Title</th>
            <th>Status</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {tips.map((tip, index) => (
            <tr className="bg-base-200" key={tip._id}>
              <td>{index + 1}</td>
              <td>{tip.name}</td>
              <td>{tip.title}</td>
              <td>{tip.status}</td>
              <td>
                <NavLink to={`/updateTip/${tip._id}`}>
                  <button className="btn btn-xs bg-red-500 flex items-center gap-1">
                    Update <LuArrowBigUpDash size={20} />
                  </button>
                </NavLink>
              </td>
              <td>
                <button
                  className="btn btn-sm btn-error flex items-center gap-1"
                  onClick={() => handledeleteData(tip._id)}
                >
                  <MdDeleteSweep size={20} /> Delete
                </button>
              </td>
            </tr>
          ))}
          {tips.length === 0 && !loading && (
            <tr>
              <td colSpan="6" className="text-center text-gray-500 py-6">
                No tips found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyTips;
