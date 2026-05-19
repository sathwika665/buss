import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import TrackingPage from "./components/TrackingPage";
import SosModal from "./components/SosModal";
import {
  subscribeToFirebaseGPS,
  startRouteSimulation,
  isFirebaseAvailable,
} from "./firebase";
import "./App.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("landing"); // 'landing' | 'tracking'
  const [selectedRoute, setSelectedRoute] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  // Live GPS Tracking state (starts at LB Nagar Metro default center)
  const [gpsData, setGpsData] = useState({
    lat: 17.3460,
    lng: 78.5510,
    speed: 0.0,
    sos: 0,
    isLive: false,
  });

  const [isSimulatorActive, setIsSimulatorActive] = useState(false);
  const [hasDismissedSos, setHasDismissedSos] = useState(false);

  // 1. Live Firebase Realtime Subscription Setup
  useEffect(() => {
    // If we're simulating, we let the simulation interval override Firebase values
    if (isSimulatorActive) return;

    let unsubscribe = () => {};

    if (isFirebaseAvailable) {
      unsubscribe = subscribeToFirebaseGPS((updatedData) => {
        setGpsData((prev) => {
          // If SOS state switches from safe (0) to active (1), reset dismissal overlay
          if (updatedData.sos === 1 && prev.sos === 0) {
            setHasDismissedSos(false);
          }
          return updatedData;
        });
      });
    } else {
      // If Firebase credentials are not set up yet, run local simulator out of the box
      setIsSimulatorActive(true);
    }

    return () => unsubscribe();
  }, [isSimulatorActive]);

  // 2. Demo Route Simulator Loop Setup
  useEffect(() => {
    if (!isSimulatorActive) return;

    // Start simulation feeding sequential route coordinates
    const stopSimulation = startRouteSimulation((simulatedData) => {
      setGpsData((prev) => {
        if (simulatedData.sos === 1 && prev.sos === 0) {
          setHasDismissedSos(false);
        }
        return simulatedData;
      });
    }, { intervalMs: 3000 });

    return () => stopSimulation();
  }, [isSimulatorActive]);

  // Confirm Route Selection from dropdowns
  const handleConfirmRoute = (route, year) => {
    setSelectedRoute(route);
    setSelectedYear(year);
    setCurrentPage("tracking");
  };

  // Toggle between active Simulation Mode vs. Firebase Hardware mode
  const handleToggleSimulator = () => {
    if (isSimulatorActive) {
      setIsSimulatorActive(false);
      // Reset coordinates to LB Nagar default before listening to hardware
      setGpsData({
        lat: 17.3460,
        lng: 78.5510,
        speed: 0.0,
        sos: 0,
        isLive: isFirebaseAvailable,
      });
    } else {
      setIsSimulatorActive(true);
    }
  };

  // Manual Trigger SOS in simulation mode
  const handleTriggerDemoSos = (newSosValue) => {
    if (newSosValue === 1) {
      setHasDismissedSos(false);
    }
    setGpsData((prev) => ({
      ...prev,
      sos: newSosValue,
    }));
  };

  // Go back to the dropdown landing screen
  const handleGoBack = () => {
    setCurrentPage("landing");
  };

  // Check if we should pop up the Emergency SOS Modal
  // It is active if coordinates have sos = 1 AND user has not clicked dismiss/mute
  const isSosModalActive = gpsData.sos === 1 && !hasDismissedSos;

  return (
    <div style={{ width: "100%", margin: "0 auto" }}>
      {/* Route Views */}
      {currentPage === "landing" ? (
        <LandingPage onConfirm={handleConfirmRoute} />
      ) : (
        <TrackingPage
          gpsData={gpsData}
          isSimulatorActive={isSimulatorActive}
          onToggleSimulator={handleToggleSimulator}
          onTriggerDemoSos={handleTriggerDemoSos}
          onGoBack={handleGoBack}
        />
      )}

      {/* Global Emergency SOS Modal Overlay */}
      {isSosModalActive && (
        <SosModal
          lat={gpsData.lat}
          lng={gpsData.lng}
          speed={gpsData.speed}
          isLive={gpsData.isLive}
          onDismiss={() => setHasDismissedSos(true)}
        />
      )}
    </div>
  );
}
