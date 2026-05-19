import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import { ArrowLeft, Play, Pause, AlertTriangle, ShieldCheck, Zap, Compass } from "lucide-react";
import { LBNAGAR_ROUTE } from "../firebase";

// Helper component to auto-pan the map as the bus coordinates update
function MapRecenter({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom(), { animate: true, duration: 1 });
    }
  }, [center, map]);
  return null;
}

export default function TrackingPage({
  gpsData,
  isSimulatorActive,
  onToggleSimulator,
  onTriggerDemoSos,
  onGoBack,
}) {
  const [etaText, setEtaText] = useState("Calculating...");

  // custom Leaflet HTML DivIcon for the bus marker
  const createBusIcon = (isSos) => {
    return L.divIcon({
      className: "pulse-marker-icon",
      html: `
        <div class="pulse-marker-wrapper">
          <div class="pulse-marker-ring ${isSos ? "sos-marker-ring" : ""}"></div>
          <div class="pulse-marker-dot ${isSos ? "sos-marker-dot" : ""}"></div>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
  };

  // Predefined markers for stops along the NH65 LB Nagar route
  const stops = [
    { name: "LB Nagar Metro (Start)", coords: LBNAGAR_ROUTE[0] },
    { name: "Dilsukhnagar Station", coords: LBNAGAR_ROUTE[3] },
    { name: "Malakpet Gate", coords: LBNAGAR_ROUTE[5] },
    { name: "Osmania University Gate", coords: LBNAGAR_ROUTE[11] },
    { name: "College Campus (End)", coords: LBNAGAR_ROUTE[12] },
  ];

  // Calculate generic ETA based on remaining waypoints
  useEffect(() => {
    if (!gpsData) return;
    
    // Find closest waypoint index to current lat/lng
    let minDistance = Infinity;
    let closestIndex = 0;
    
    LBNAGAR_ROUTE.forEach((pt, idx) => {
      const dist = Math.pow(pt[0] - gpsData.lat, 2) + Math.pow(pt[1] - gpsData.lng, 2);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    const remainingPoints = LBNAGAR_ROUTE.length - 1 - closestIndex;
    if (remainingPoints <= 0) {
      setEtaText("Arrived at Campus");
    } else {
      // 2 minutes per simulated waypoint
      const etaMinutes = remainingPoints * 2;
      setEtaText(`${etaMinutes} mins remaining`);
    }
  }, [gpsData]);

  if (!gpsData) {
    return (
      <div style={{ display: "flex", height: "100vh", alignItems: "center", justifyContent: "center", backgroundColor: "#f8fafc" }}>
        <p style={{ fontSize: "16px", fontWeight: "600", color: "#64748b" }}>Connecting to GPS Feed...</p>
      </div>
    );
  }

  const busCenter = [gpsData.lat, gpsData.lng];

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", position: "relative", backgroundColor: "#f1f5f9" }}>
      
      {/* Top Floating Header Panel */}
      <header
        className="glass-panel"
        style={{
          margin: "16px",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          boxShadow: "var(--shadow-md)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            onClick={onGoBack}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#0f172a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "6px",
              borderRadius: "50%",
              backgroundColor: "#f1f5f9"
            }}
          >
            <ArrowLeft size={20} />
          </button>
          <div style={{ textAlign: "left" }}>
            <h2 style={{ fontSize: "18px", color: "#0f172a", margin: 0, fontWeight: "800", fontFamily: "var(--font-heading)" }}>
              LB Nagar Route Monitoring
            </h2>
            <span style={{ fontSize: "12px", color: gpsData.isLive ? "#00cc66" : "#64748b", fontWeight: "700", display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: gpsData.isLive ? "#00cc66" : "#94a3b8",
                display: "inline-block",
                animation: gpsData.isLive ? "pulse-ring 1s infinite" : "none"
              }}></span>
              {gpsData.isLive ? "LIVE Hardware Connected" : "Demo Mode Simulator"}
            </span>
          </div>
        </div>

        {/* Quick ETA Badge */}
        <div
          style={{
            backgroundColor: "rgba(0, 204, 102, 0.1)",
            color: "#00b355",
            padding: "8px 16px",
            borderRadius: "30px",
            fontWeight: "700",
            fontSize: "13px"
          }}
        >
          ETA: {etaText}
        </div>
      </header>

      {/* Main Map Area */}
      <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
        <MapContainer
          center={busCenter}
          zoom={14}
          scrollWheelZoom={true}
          zoomControl={false}
        >
          {/* Tile Layer (Standard Street Map style) */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Polyline showing LB Nagar NH65 bus route */}
          <Polyline
            positions={LBNAGAR_ROUTE}
            pathOptions={{ color: "#00cc66", weight: 5, opacity: 0.7 }}
          />

          {/* Markers for specific bus stops */}
          {stops.map((stop, idx) => (
            <Marker
              key={idx}
              position={stop.coords}
              icon={L.icon({
                iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
                shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
                iconSize: [20, 30],
                iconAnchor: [10, 30],
              })}
            >
              {/* Leaflet popups */}
            </Marker>
          ))}

          {/* Pulsing Bus Marker moving in real-time */}
          <Marker position={busCenter} icon={createBusIcon(gpsData.sos === 1)} />

          {/* Auto panning trigger */}
          <MapRecenter center={busCenter} />
        </MapContainer>
      </div>

      {/* Bottom Control Overlay & Speed Dashboard */}
      <div
        className="glass-panel"
        style={{
          margin: "16px",
          padding: "20px 24px",
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          boxShadow: "var(--shadow-lg)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          alignItems: "center"
        }}
        className="map-overlay-panel responsive-bottom-panel"
      >
        {/* Speedometer Widget */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px", textAlign: "left" }}>
          {/* Circular speed badge */}
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              backgroundColor: gpsData.sos === 1 ? "rgba(239,68,68,0.1)" : "rgba(0, 204, 102, 0.1)",
              border: `3px solid ${gpsData.sos === 1 ? "#ef4444" : "#00cc66"}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            }}
          >
            <Compass size={18} color={gpsData.sos === 1 ? "#ef4444" : "#00cc66"} style={{ animation: gpsData.speed > 0 ? "spin 4s linear infinite" : "none" }} />
            <span style={{ fontSize: "20px", fontWeight: "800", color: gpsData.sos === 1 ? "#ef4444" : "#0f172a", fontFamily: "var(--font-heading)", lineHeight: "1" }}>
              {gpsData.speed}
            </span>
            <span style={{ fontSize: "8px", fontWeight: "600", color: "#64748b" }}>KM/H</span>
          </div>
          <div>
            <span style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", fontWeight: "700" }}>Live Analytics</span>
            <h4 style={{ fontSize: "16px", color: "#0f172a", fontWeight: "700", marginTop: "2px" }}>
              {gpsData.speed > 0 ? "Bus is actively moving" : "Bus is stationary"}
            </h4>
            <p style={{ fontSize: "12px", color: "#94a3b8", fontFamily: "monospace" }}>
              Lat: {gpsData.lat.toFixed(5)}, Lng: {gpsData.lng.toFixed(5)}
            </p>
          </div>
        </div>

        {/* Demo Simulator Control Options */}
        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
          {/* Toggle Simulator */}
          <button
            onClick={onToggleSimulator}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 18px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              backgroundColor: isSimulatorActive ? "#0f172a" : "#ffffff",
              color: isSimulatorActive ? "#ffffff" : "#0f172a",
              fontWeight: "700",
              fontSize: "13px",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            {isSimulatorActive ? (
              <>
                <Pause size={16} /> Pause Demo Route
              </>
            ) : (
              <>
                <Play size={16} /> Run Demo Route
              </>
            )}
          </button>

          {/* Trigger SOS in Simulator */}
          <button
            onClick={() => onTriggerDemoSos(gpsData.sos === 1 ? 0 : 1)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 18px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: gpsData.sos === 1 ? "#10b981" : "#ef4444",
              color: "#ffffff",
              fontWeight: "700",
              fontSize: "13px",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            {gpsData.sos === 1 ? (
              <>
                <ShieldCheck size={16} /> Reset Safe State
              </>
            ) : (
              <>
                <AlertTriangle size={16} /> Trigger Demo SOS
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
