import React from "react";
import SignupForm from "./SignupForm";
import LoginForm from "./LoginForm";

const Template = ({ title, description, formType }) => {
  return (
    <div className="h-[calc(100%-50px)]">
      <div className="bg-white shadow-lg">
        {/* <h1 className="text-3xl font-bold text-gray-800 mb-2">{title}</h1>
        <h3 className="text-gray-600 mb-6">{description}</h3> */}
        {formType === "signup" ? <SignupForm /> : <LoginForm />}
      </div>
    </div>
  );
};

export default Template;
