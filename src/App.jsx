import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";


import ProgramTracking from "./pages/ProgramTracking";
import ProductionVisibility from "./pages/ProductionVisibility";
import QualityCompliance from "./pages/QualityCompliance";
import SupplyChain from "./pages/SupplyChain";
import AfterSales from "./pages/AfterSales";
import Collaboration from "./pages/Collaboration";
import Analytics from "./pages/Analytics";
import Integrations from "./pages/Integrations";
import CoreDataObjects from "./pages/CoreDataObjects";
import KeyRequirements from "./pages/KeyRequirements";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <>
              <Navbar />
              <div className="container">
                <Routes>
                  <Route path="/" element={<ProgramTracking />} />
                  <Route path="/production" element={<ProductionVisibility />} />
                  <Route path="/quality" element={<QualityCompliance />} />
                  <Route path="/supply" element={<SupplyChain />} />
                  <Route path="/aftersales" element={<AfterSales />} />
                  <Route path="/collaboration" element={<Collaboration />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/integrations" element={<Integrations />} />
                  <Route path="/core-data" element={<CoreDataObjects />} />
                  <Route path="/requirements" element={<KeyRequirements />} />
                </Routes>
              </div>
            </>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}