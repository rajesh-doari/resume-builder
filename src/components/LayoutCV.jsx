import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/authContext";

import Layout1 from "./Layouts/CVPreview1";
import Layout2 from "./Layouts/CVPreview2";
import Layout3 from "./Layouts/CVPreview3";

const LayoutCV = ({ readOnly = false }) => {
  const { cv_id } = useParams();
  const { user } = useAuth();
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (cv_id) {
      axios
        .get(`http://localhost:9000/api/cv/${cv_id}`, {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
          withCredentials: true,
        })
        .then((res) => {
          setCvData(res.data.cv);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    } else {
      setCvData({
        layout: 1,
        basicDetails: {},
        education: [],
        experience: [],
        projects: [],
        skills: [],
        socials: [],
      });
      setLoading(false);
    }
  }, [cv_id]);

  const handleSave = async () => {
    if (readOnly) return;
    try {
      if (cvId) {
        await axios.put(`http://localhost:9000/api/cv/${cvId}`, {
          ...cvData,
          user: user.id,
        });
      } else {
        await axios.post(`http://localhost:9000/api/cv`, {
          ...cvData,
          user: user.id,
        });
      }
      alert("CV saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save CV");
    }
  };

  if (loading) return <p>Loading CV...</p>;

  let LayoutComponent;
  switch (cvData.layout) {
    case 2:
      LayoutComponent = Layout2;
      break;
    case 3:
      LayoutComponent = Layout3;
      break;
    default:
      LayoutComponent = Layout1;
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">
        {readOnly ? "Preview CV" : cv_id ? "Edit CV" : "Create New CV"}
      </h1>

      <LayoutComponent
        data={cvData}
        setCvData={setCvData}
        readOnly={readOnly}
      />

      {!readOnly && (
        <button
          onClick={handleSave}
          className="mt-4 px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save CV
        </button>
      )}
    </div>
  );
};

export default LayoutCV;
