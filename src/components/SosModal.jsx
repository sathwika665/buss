import React, { useEffect, useState } from "react";
import { AlertOctagon, Phone, MapPin, ExternalLink, ShieldAlert, Volume2, VolumeX } from "lucide-react";

export default function SosModal({ lat, lng, speed, isLive, onDismiss }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const mapLink = `https://maps.google.com/?q=${lat},${lng}`;

  // Simple Synthesized Audio Siren Alarm
  useEffect(() => {
    if (!soundEnabled) return;

    let audioContext;
    let oscillator;
    let gainNode;
    let sirenInterval;

    try {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      oscillator = audioContext.createOscillator();
      gainNode = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.start();

      // Alternate frequencies to sound like an emergency siren
      let isHigh = false;
      sirenInterval = setInterval(() => {
        if (oscillator) {
          oscillator.frequency.setValueAtTime(isHigh ? 960 : 720, audioContext.currentTime);
          isHigh = !isHigh;
        }
      }, 500);
    } catch (e) {
      console.warn("Web Audio API not supported or blocked by user interaction policy.");
    }

    return () => {
      clearInterval(sirenInterval);
      try {
        if (oscillator) oscillator.stop();
        if (audioContext) audioContext.close();
      } catch (e) {}
    };
  }, [soundEnabled]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(10, 11, 16, 0.95)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        overflowY: "auto",
      }}
      className="fade-in"
    >
      {/* Background Pulsing Emergency Flashes */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          opacity: 0.15,
          zIndex: 0,
        }}
        className="blink-danger"
      />

      <div
        className="glass-panel"
        style={{
          width: "100%",
          maxWidth: "520px",
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 25px 50px -12px rgba(239, 68, 68, 0.4)",
          position: "relative",
          zIndex: 10,
          border: "2px solid #ef4444",
          textAlign: "center",
        }}
      >
        {/* Toggle Siren Button */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "rgba(241, 245, 249, 0.9)",
            border: "1px solid #cbd5e1",
            borderRadius: "50%",
            width: "42px",
            height: "42px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: soundEnabled ? "#ef4444" : "#64748b",
            transition: "all 0.2s",
          }}
          title={soundEnabled ? "Mute Siren Alarm" : "Unmute Siren Alarm"}
        >
          {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>

        {/* Siren Warning Icon */}
        <div style={{ display: "inline-flex", justifyContent: "center", marginBottom: "20px" }}>
          <div
            className="pulse-button"
            style={{
              width: "80px",
              height: "80px",
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "3px solid #ef4444",
            }}
          >
            <ShieldAlert size={44} color="#ef4444" style={{ animation: "bounce 1s infinite" }} />
          </div>
        </div>

        {/* Headers */}
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "30px",
            color: "#ef4444",
            marginBottom: "8px",
            fontWeight: "800",
            letterSpacing: "-0.5px",
          }}
        >
          🚨 SOS ALERT ACTIVE 🚨
        </h1>
        <p
          style={{
            color: "#475569",
            fontSize: "15px",
            marginBottom: "24px",
            fontWeight: "500",
          }}
        >
          Emergency SOS button has been triggered by the bus driver. Immediate assistance is requested.
        </p>

        {/* Status Dashboard */}
        <div
          style={{
            backgroundColor: "#fef2f2",
            border: "1px solid #fee2e2",
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "24px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
            textAlign: "left",
          }}
        >
          <div>
            <span style={{ fontSize: "11px", color: "#991b1b", textTransform: "uppercase", fontWeight: "700", display: "block" }}>
              Bus Speed
            </span>
            <span style={{ fontSize: "24px", color: "#ef4444", fontWeight: "800", fontFamily: "var(--font-heading)" }}>
              {speed} <span style={{ fontSize: "14px", fontWeight: "500" }}>km/h</span>
            </span>
          </div>

          <div>
            <span style={{ fontSize: "11px", color: "#991b1b", textTransform: "uppercase", fontWeight: "700", display: "block" }}>
              Signal Source
            </span>
            <span style={{ fontSize: "16px", color: "#b91c1c", fontWeight: "700", display: "block", marginTop: "4px" }}>
              {isLive ? "ESP32 GPS Tracker" : "Demo Simulator"}
            </span>
          </div>

          <div style={{ gridColumn: "span 2", borderTop: "1px solid #fee2e2", paddingTop: "12px" }}>
            <span style={{ fontSize: "11px", color: "#991b1b", textTransform: "uppercase", fontWeight: "700", display: "flex", alignItems: "center", gap: "4px", marginBottom: "4px" }}>
              <MapPin size={12} /> Last Known Coordinates
            </span>
            <span style={{ fontFamily: "monospace", fontSize: "13px", color: "#475569", fontWeight: "600" }}>
              Lat: {lat.toFixed(6)}, Lng: {lng.toFixed(6)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              backgroundColor: "#ef4444",
              color: "#ffffff",
              textDecoration: "none",
              padding: "14px 24px",
              borderRadius: "10px",
              fontWeight: "600",
              fontSize: "15px",
              transition: "all 0.2s",
              boxShadow: "0 4px 6px -1px rgba(239, 68, 68, 0.3)",
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#dc2626")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ef4444")}
          >
            Open in Google Maps <ExternalLink size={16} />
          </a>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <a
              href="tel:100"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                backgroundColor: "#0f172a",
                color: "#ffffff",
                textDecoration: "none",
                padding: "12px",
                borderRadius: "10px",
                fontWeight: "600",
                fontSize: "13px",
              }}
            >
              <Phone size={14} /> Police (100)
            </a>
            <a
              href="tel:108"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                backgroundColor: "#0f172a",
                color: "#ffffff",
                textDecoration: "none",
                padding: "12px",
                borderRadius: "10px",
                fontWeight: "600",
                fontSize: "13px",
              }}
            >
              <Phone size={14} /> Ambulance (108)
            </a>
          </div>

          <button
            onClick={onDismiss}
            style={{
              backgroundColor: "#f1f5f9",
              color: "#475569",
              border: "1px solid #cbd5e1",
              padding: "10px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "13px",
              marginTop: "8px",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#e2e8f0")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#f1f5f9")}
          >
            {isLive ? "Mute alert popup (Hardware keeps active)" : "Dismiss simulated SOS"}
          </button>
        </div>
      </div>
    </div>
  );
}
