import { Routes, Route, Navigate } from "react-router";
import DashBoard from "./pages/DashBoard";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Editor from "./pages/Editor";
import PrivateRoute from "./components/PrivateRoute";
import LayoutCV from "./components/LayoutCV";
import Navbar from "./components/Common/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashBoard />
            </PrivateRoute>
          }
        />

        <Route
          path="/editor"
          element={
            <PrivateRoute>
              <Editor />
            </PrivateRoute>
          }
        />

        {/* Preview CV */}
        <Route
          path="/preview/:cv_id"
          element={
            <PrivateRoute>
              <LayoutCV readOnly={true} />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
