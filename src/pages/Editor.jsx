import { useState } from "react";
import CVPreview1 from "../components/Layouts/CVPreview1";
import CVPreview2 from "../components/Layouts/CVPreview2";
import CVPreview3 from "../components/Layouts/CVPreview3";
import { useAuth } from "../context/authContext";
import { useLocation, useNavigate } from "react-router";
import axios from "axios";

export default function Editor() {
  const [layout, setLayout] = useState(1);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const { user } = useAuth();
  const location = useLocation();
  const cvData = location.state?.cvData;
  const [data, setData] = useState({
    basicDetails: {
      image: cvData?.basicDetails?.image || "",
      name: cvData?.basicDetails?.name || "",
      email: cvData?.basicDetails?.email || "",
      phone: cvData?.basicDetails?.phone || "",
      address: cvData?.basicDetails?.address || "",
      city: cvData?.basicDetails?.city || "",
      state: cvData?.basicDetails?.state || "",
      pincode: cvData?.basicDetails?.pincode || "",
      intro: cvData?.basicDetails?.intro || "",
    },
    education: cvData?.education || [],
    experience: cvData?.experience || [],
    projects: cvData?.projects || [],
    skills: cvData?.skills || [],
    socials: cvData?.socials || [],
  });

  console.log(data);
  console.log(cvData);

  const updateBasic = (field, value) => {
    setData((prev) => ({
      ...prev,
      basicDetails: { ...prev.basicDetails, [field]: value },
    }));
  };

  const addItem = (section) => {
    setData((prev) => ({
      ...prev,
      [section]: [...prev[section], {}],
    }));
  };

  const updateItem = (section, index, field, value) => {
    const updated = [...data[section]];
    updated[index] = { ...updated[index], [field]: value };
    setData({ ...data, [section]: updated });
  };

  const removeItem = (section, index) => {
    const updated = data[section].filter((_, i) => i !== index);
    console.log(updated);
    setData({ ...data, [section]: updated });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h3 className="text-lg font-semibold mb-2">Basic Details</h3>
            {/* <input
              type="file"
              onChange={(e) =>
                updateBasic("image", URL.createObjectURL(e.target.files[0]))
              }
              className="mb-2 w-full"
            /> */}
            {[
              "name",
              "email",
              "phone",
              "address",
              "city",
              "state",
              "pincode",
            ].map((field) => (
              <input
                key={field}
                className="border p-2 w-full mb-2"
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={data.basicDetails[field]}
                onChange={(e) => updateBasic(field, e.target.value)}
              />
            ))}
            <textarea
              className="border p-2 w-full"
              placeholder="Introductory paragraph"
              value={data.basicDetails.intro}
              onChange={(e) => updateBasic("intro", e.target.value)}
            />
          </div>
        );

      case 2:
        return renderDynamicSection("education", [
          "degree",
          "institution",
          "percentage",
          "year",
        ]);

      case 3:
        return renderDynamicSection("experience", [
          "organization",
          "location",
          "position",
          "ctc",
          "joiningDate",
          "leavingDate",
          "technologies",
        ]);

      case 4:
        return renderDynamicSection("projects", [
          "title",
          "teamSize",
          "duration",
          "technologies",
          "description",
        ]);

      case 5:
        return renderDynamicSection("skills", ["skill", "percentage"]);

      case 6:
        return renderDynamicSection("socials", ["platform", "link"]);

      default:
        return null;
    }
  };

  const renderDynamicSection = (section, fields) => (
    <div>
      <h3 className="text-lg font-semibold mb-3 capitalize">{section}</h3>
      {data[section].map((item, i) => (
        <div key={i} className="border p-3 mb-3 rounded bg-white">
          {fields.map((field) => (
            <input
              key={field}
              className="border p-2 w-full mb-2"
              placeholder={field}
              value={item[field] || ""}
              onChange={(e) => updateItem(section, i, field, e.target.value)}
            />
          ))}
          <button
            onClick={() => removeItem(section, i)}
            className="text-red-500 text-sm"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={() => addItem(section)}
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        + Add {section.slice(0, -1)}
      </button>
    </div>
  );

  const updateCV = async (id) => {
    try {
      const response = await axios.put(
        `http://localhost:9000/api/cv/${id}`,
        {
          ...data,
          layout,
          user: user?.id,
        },
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
          withCredentials: true,
        }
      );

      alert("CV updated successfully!");
      console.log(response.data);

      // Update local state with returned CV
      setData(response.data.cv || response.data);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Error updating CV. Please try again.");
    }
    console.log("hello");
  };

  const handleSaveCV = async () => {
    if (step !== 6) return;

    try {
      const response = await axios.post(
        "http://localhost:9000/api/cv/",
        {
          ...data,
          layout,
          user: user?.id,
        },
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
          withCredentials: true,
        }
      );

      alert("CV saved successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Error saving CV. Please try again.");
    }
  };

  return (
    <div className="flex h-screen">
      <div className="w-1/2 p-4 overflow-y-auto bg-gray-50 border-r">
        <h2 className="text-xl font-semibold mb-4">CV Editor</h2>

        {/* Stepper */}
        <div className="flex justify-between mb-4">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <button
              key={num}
              onClick={() => setStep(num)}
              className={`px-3 py-1 rounded ${
                step === num
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              Step {num}
            </button>
          ))}
        </div>

        {renderStep()}

        <div className="flex space-x-4 mt-4">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              onClick={() => setLayout(num)}
              className={`px-3 py-1 rounded ${
                layout === num
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-blue-600"
              }`}
            >
              Layout {num}
            </button>
          ))}
        </div>
        <div className="flex space-x-3 mt-3">
          <button
            onClick={() => navigate("/dashboard")}
            className={`px-4 py-1 mt-2 rounded-2xl text-white font-semibold 
    ${"bg-blue-600  cursor-pointer"}`}
          >
            Back
          </button>
          {cvData ? (
            <button
              onClick={() => updateCV(cvData._id)}
              className={`px-4 py-2 mt-2 rounded-2xl text-white font-semibold 
    ${"bg-blue-600  cursor-pointer"}`}
            >
              Update CV
            </button>
          ) : (
            <button
              onClick={handleSaveCV}
              className={`px-4 py-2 mt-2 rounded-2xl text-white font-semibold 
    ${"bg-blue-600  cursor-pointer"}`}
            >
              Save CV
            </button>
          )}
        </div>
      </div>

      <div className="w-1/2 bg-white p-4 overflow-y-auto">
        {layout === 1 && <CVPreview1 data={data} />}
        {layout === 2 && <CVPreview2 data={data} />}
        {layout === 3 && <CVPreview3 data={data} />}
      </div>
    </div>
  );
}
