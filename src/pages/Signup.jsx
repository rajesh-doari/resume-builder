import React, { useEffect } from "react";
import Template from "../components/Authentication/Template";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router";

const Signup = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);
  return (
    <div>
      <Template
        title="Welcome Back"
        description="Build your skills, future and beyond"
        formType="signup"
      />
    </div>
  );
};

export default Signup;
