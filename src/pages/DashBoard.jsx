import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/authContext";
import Card from "../components/Card/Card";

const Dashboard = ({ userId }) => {
  const navigate = useNavigate();
  const [cvs, setCVs] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  console.log(cvs);

  const handleCreateCV = () => {
    navigate("/editor");
  };

  const fetchCVs = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:9000/api/cv/user/${user?.id}`,
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
          withCredentials: true,
        }
      );
      setCVs(response.data.cvs);
      console.log(response.data.cvs);
    } catch (error) {
      console.error("Error fetching CVs:", error);
      alert("Failed to load CVs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) fetchCVs();
  }, [user?.id]);

  const handleView = (id) => navigate(`/preview/${id}`);
  const handleEdit = (id, cv) => {
    console.log("-------", cv), navigate(`/editor`, { state: { cvData: cv } });
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this CV?")) return;
    try {
      await axios.delete(`http://localhost:9000/api/cv/${id}`);
      setCVs(cvs.filter((cv) => cv._id !== id));
    } catch (error) {
      console.error("Error deleting CV:", error);
      alert("Failed to delete CV");
    }
  };

  if (loading) return <p>Loading CVs...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My CV Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Manage your CVs — create, edit, delete.
          </p>
        </div>
        <button
          onClick={handleCreateCV}
          className="bg-blue-600 text-white px-5 py-2 rounded-md shadow hover:bg-blue-700 transition duration-200"
        >
          + Create New CV
        </button>
      </div>

      {cvs.length === 0 ? (
        <p>No CVs found. Create one to get started!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cvs.map((cv) => (
            <Card
              cv={cv}
              handleView={handleView}
              handleEdit={() => handleEdit(cv.id, cv)}
              handleDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
