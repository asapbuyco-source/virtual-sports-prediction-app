import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import PredictorPage from "./pages/PredictorPage";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/predict"
        element={
          <ProtectedRoute>
            <PredictorPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}