import React, { useEffect, useState } from "react";
import { NavLink } from "react-router"; 

const BrowseTipsTable = () => {
  const [tips, setTips] = useState([]);
  const [filteredTips, setFilteredTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  useEffect(() => {
    fetch("https://garden-server-xi.vercel.app/gardentips")
      .then((res) => res.json())
      .then((data) => {
        setTips(data);
        setFilteredTips(data);
        setLoading(false);
      });
  }, []);

  const handleDifficultyChange = (e) => {
    const value = e.target.value;
    setSelectedDifficulty(value);

    if (value === "") {
      setFilteredTips(tips);
    } else {
      const filtered = tips.filter(
        (tip) => tip.difficulty?.toLowerCase() === value.toLowerCase()
      );
      setFilteredTips(filtered);
    }
  };

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4 text-center">Browse Garden Tips</h2>

    
      <div className="mb-4 text-center">
        <label className="mr-2 font-semibold">Filter by Difficulty:</label>
        <select
          className="border px-3 py-2 rounded"
          value={selectedDifficulty}
          onChange={handleDifficultyChange}
        >
          <option value="">All</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Plant</th>
              <th>Category</th>
              <th>Difficulty</th>
              <th>Availability</th>
              <th>Show more</th>
            </tr>
          </thead>
          <tbody>
            {filteredTips.map((tip, index) => (
              <tr key={tip._id}>
                <td>{index + 1}</td>
                <td>{tip.name}</td>
                <td>{tip.email}</td>
                <td>{tip.plant}</td>
                <td>{tip.category}</td>
                <td>{tip.difficulty}</td>
                <td>{tip.availability}</td>
                <td>
                  <NavLink to={`/gardentips/${tip._id}`}>
                    <button className="btn btn-sm">See more</button>
                  </NavLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BrowseTipsTable;
