import React, { useState } from "react";
import LoginScreen from "./components/LoginScreen.jsx";
import FarmerOnboarding from "./components/FarmerOnboarding.jsx";
import FarmerDashboard from "./dashboards/FarmerDashboard.jsx";
import FieldWorkerDashboard from "./dashboards/FieldWorkerDashboard.jsx";
import VetDashboard from "./dashboards/VetDashboard.jsx";
import LabDashboard from "./dashboards/LabDashboard.jsx";
import OfficerDashboard from "./dashboards/OfficerDashboard.jsx";
import { SAMPLE_FARMER, SAMPLE_ANIMALS, SAMPLE_REPORTS } from "./data/constants.js";

export default function App() {
  const [role, setRole] = useState(null);
  const [onboarding, setOnboarding] = useState(false);
  const [farmer, setFarmer] = useState(null);
  const [animals, setAnimals] = useState([]);
  const [reports, setReports] = useState(SAMPLE_REPORTS);

  const handleRoleSelect = (id) => {
    if (id === "farmer" && !farmer) setOnboarding(true);
    else setRole(id);
  };

  const finishOnboarding = (profile, animalList) => {
    setFarmer(profile);
    setAnimals(animalList);
    setOnboarding(false);
    setRole("farmer");
  };

  // One click, no typing — loads a fully pre-filled farmer straight to the dashboard.
  const quickDemo = () => {
    setFarmer(SAMPLE_FARMER);
    setAnimals(SAMPLE_ANIMALS);
    setOnboarding(false);
    setRole("farmer");
  };

  const logout = () => setRole(null);

  return (
    <div>
      {!role && !onboarding && <LoginScreen onSelect={handleRoleSelect} onQuickDemo={quickDemo} />}
      {onboarding && <FarmerOnboarding onComplete={finishOnboarding} onBack={() => setOnboarding(false)} />}
      {role === "farmer" && farmer && (
        <FarmerDashboard farmer={farmer} animals={animals} reports={reports} setReports={setReports} onLogout={logout} />
      )}
      {role === "fieldworker" && <FieldWorkerDashboard reports={reports} onLogout={logout} />}
      {role === "vet" && <VetDashboard reports={reports} setReports={setReports} onLogout={logout} />}
      {role === "lab" && <LabDashboard onLogout={logout} />}
      {role === "officer" && <OfficerDashboard onLogout={logout} />}
    </div>
  );
}
