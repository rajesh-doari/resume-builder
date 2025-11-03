import React from "react";

const Card = ({ cv, handleView, handleEdit, handleDelete }) => {
  return (
    <div
      key={cv._id}
      className="bg-white p-4 rounded-md shadow hover:shadow-md transition"
    >
      <h3 className="text-lg font-semibold text-gray-800">
        {cv.basicDetails.name || "Unnamed CV"}
      </h3>
      <p className="text-sm text-gray-500 mt-1">
        Last updated: {new Date(cv.updatedAt).toLocaleDateString()}
      </p>
      <div className="flex justify-between mt-4">
        <button
          onClick={() => handleView(cv._id)}
          className="text-blue-600 hover:underline text-sm"
        >
          View
        </button>
        <button
          onClick={() => handleEdit(cv._id, cv)}
          className="text-green-600 hover:underline text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(cv._id)}
          className="text-red-600 hover:underline text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Card;
