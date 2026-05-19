import React, { useState } from "react";
import { Clock, MapPin, AlertCircle, Bus, Mail, Phone, MapPinCheck, ArrowRight } from "lucide-react";

export default function LandingPage({ onConfirm }) {
  const [route, setRoute] = useState("");
  const [year, setYear] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!route) {
      setError("Please select a bus route.");
      return;
    }
    if (!year) {
      setError("Please select your year of study.");
      return;
    }
    setError("");
    onConfirm(route, year);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#f8fafc" }}>
      
      {/* Top Navbar Header */}
      <header
        style={{
          padding: "20px 5%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#ffffff",
          boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
          borderBottom: "1px solid #e2e8f0"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            backgroundColor: "#00cc66",
            padding: "8px",
            borderRadius: "8px",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Bus size={22} />
          </div>
          <div>
            <h4 style={{ fontSize: "16px", color: "#0f172a", margin: 0, fontWeight: "800", letterSpacing: "-0.3px", fontFamily: "var(--font-heading)" }}>
              Gokaraju Rangaraju
            </h4>
            <span style={{ fontSize: "11px", color: "#00cc66", fontWeight: "700", textTransform: "uppercase", display: "block" }}>
              Bus Buddies
            </span>
          </div>
        </div>
      </header>

      {/* Main Page Hero Grid */}
      <main style={{ flex: 1, padding: "40px 5% 60px", maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        
        {/* Row 1: Left Text Title & Right Form Dropdowns */}
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "1.2fr 1fr", 
            gap: "40px", 
            alignItems: "center",
            marginBottom: "60px"
          }}
          className="responsive-hero-grid"
        >
          {/* Left Title Panel */}
          <div style={{ textAlign: "left" }}>
            <span style={{ 
              backgroundColor: "rgba(0, 204, 102, 0.1)", 
              color: "#00b355", 
              padding: "6px 14px", 
              borderRadius: "20px", 
              fontSize: "12px", 
              fontWeight: "700", 
              letterSpacing: "0.5px", 
              textTransform: "uppercase",
              display: "inline-block",
              marginBottom: "16px"
            }}>
              Live Tracking Enabled
            </span>
            <h1
              style={{
                fontSize: "44px",
                lineHeight: "1.15",
                fontWeight: "800",
                color: "#0f172a",
                marginBottom: "12px",
                letterSpacing: "-1px",
                fontFamily: "var(--font-heading)",
                textTransform: "uppercase"
              }}
            >
              Seamless Bus <br/>Monitoring Made Easy
            </h1>
            <p style={{ fontSize: "18px", color: "#475569", fontWeight: "500", wordSpacing: "1px" }}>
              Track • Ride • Arrive
            </p>
          </div>

          {/* Right Form Dropdowns (mirrors screenshot exactly) */}
          <div
            className="glass-panel"
            style={{
              padding: "32px",
              backgroundColor: "#ffffff",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)",
              borderRadius: "16px",
              border: "1px solid #e2e8f0"
            }}
          >
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Select Route */}
              <div>
                <select
                  value={route}
                  onChange={(e) => setRoute(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "14px 18px",
                    borderRadius: "10px",
                    backgroundColor: "#000000",
                    color: "#ffffff",
                    border: "none",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                    appearance: "none",
                    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg fill='white' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 16px center",
                    outline: "none"
                  }}
                >
                  <option value="" style={{ color: "#aaa" }}>Select Bus Route</option>
                  <option value="lbnagar">L.B. Nagar (Real-time IoT Route)</option>
                  <option value="gachibowli">Gachibowli Route (Upcoming)</option>
                </select>
              </div>

              {/* Select Year */}
              <div>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "14px 18px",
                    borderRadius: "10px",
                    backgroundColor: "#000000",
                    color: "#ffffff",
                    border: "none",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                    appearance: "none",
                    backgroundImage: "url(\"data:image/svg+xml;utf8,<svg fill='white' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 16px center",
                    outline: "none"
                  }}
                >
                  <option value="" style={{ color: "#aaa" }}>Select Year of Study</option>
                  <option value="first year">First Year</option>
                  <option value="second year">Second Year</option>
                  <option value="third year">Third Year</option>
                  <option value="fourth year">Fourth Year</option>
                </select>
              </div>

              {error && (
                <p style={{ color: "#ef4444", fontSize: "13px", fontWeight: "600", textAlign: "left", display: "flex", alignItems: "center", gap: "6px" }}>
                  <AlertCircle size={14} /> {error}
                </p>
              )}

              {/* Confirm Button */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "10px",
                  backgroundColor: "#00cc66",
                  color: "#ffffff",
                  border: "none",
                  fontSize: "15px",
                  fontWeight: "700",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  boxShadow: "0 4px 12px rgba(0, 204, 102, 0.2)"
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#00b355")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#00cc66")}
              >
                Confirm Selection <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Row 2: Vector Map Illustration (centered exactly like screenshot) */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "70px" }} className="fade-in">
          <div
            style={{
              width: "100%",
              maxWidth: "580px",
              backgroundColor: "#fef3c7", // Warm background styling
              padding: "36px 40px",
              borderRadius: "24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              boxShadow: "0 4px 20px rgba(0,0,0,0.03)"
            }}
          >
            {/* Highly customized SVG graphic mimicking the screenshot's character illustration */}
            <svg viewBox="0 0 400 240" style={{ width: "100%", height: "auto" }}>
              {/* Background Map Grid Card */}
              <rect x="150" y="30" width="220" height="150" rx="16" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
              {/* Roads on map */}
              <path d="M 150 90 L 370 90 M 150 140 L 370 140 M 210 30 L 210 180 M 310 30 L 310 180" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
              {/* Bus Route Path (Green Polyline) */}
              <path d="M 180 90 L 210 90 L 210 140 L 310 140 L 310 100" fill="none" stroke="#00cc66" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              {/* Bus on map icon */}
              <circle cx="180" cy="90" r="7" fill="#0f172a" />
              {/* Pin marker on map */}
              <path d="M 310 75 C 306 75, 303 78, 303 82 C 303 87, 310 95, 310 95 C 310 95, 317 87, 317 82 C 317 78, 314 75, 310 75 Z" fill="#ef4444" />
              <circle cx="310" cy="82" r="3" fill="#ffffff" />

              {/* College Student Waiting with computer vector style */}
              {/* Couch/Platform */}
              <rect x="20" y="170" width="160" height="16" rx="8" fill="#e2e8f0" />
              {/* Laptop Bag */}
              <circle cx="45" cy="155" r="16" fill="#cbd5e1" />
              <rect x="35" y="155" width="20" height="20" rx="3" fill="#94a3b8" />
              {/* Girl Jacket */}
              <path d="M 90 176 C 90 140, 140 140, 140 176 Z" fill="#00cc66" />
              {/* Girl Head */}
              <circle cx="115" cy="115" r="14" fill="#fed7aa" />
              {/* Hair */}
              <path d="M 101 115 C 101 100, 129 100, 129 115 C 129 110, 101 110, 101 115" fill="#0f172a" />
              <circle cx="98" cy="120" r="6" fill="#0f172a" />
              {/* Girl Arm & Laptop */}
              <path d="M 110 145 Q 130 140 135 152" fill="none" stroke="#fed7aa" strokeWidth="7" strokeLinecap="round" />
              <polygon points="125,148 145,148 152,138 128,138" fill="#0f172a" />
            </svg>
          </div>
        </div>

        {/* Section 3: Features Grid */}
        <div style={{ marginBottom: "60px" }}>
          <h2
            style={{
              fontSize: "26px",
              fontWeight: "800",
              color: "#0f172a",
              marginBottom: "32px",
              fontFamily: "var(--font-heading)",
              textTransform: "uppercase"
            }}
          >
            Features
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px"
            }}
            className="responsive-features-grid"
          >
            {/* Card 1: Expected Time of Arrival */}
            <div
              className="glass-panel hover-scale"
              style={{
                display: "flex",
                gap: "20px",
                padding: "28px",
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                textAlign: "left",
                borderRadius: "14px"
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "12px",
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0f172a",
                  flexShrink: 0
                }}
              >
                <Clock size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: "17px", fontWeight: "700", color: "#0f172a", marginBottom: "6px" }}>
                  Expected Time of Arrival
                </h4>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.4" }}>
                  No more guesswork! Get accurate arrival times for your bus and plan your journey with ease.
                </p>
              </div>
            </div>

            {/* Card 2: Live GPS Tracking */}
            <div
              className="glass-panel hover-scale"
              style={{
                display: "flex",
                gap: "20px",
                padding: "28px",
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                textAlign: "left",
                borderRadius: "14px"
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "12px",
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0f172a",
                  flexShrink: 0
                }}
              >
                <MapPin size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: "17px", fontWeight: "700", color: "#0f172a", marginBottom: "6px" }}>
                  Live GPS Tracking
                </h4>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.4" }}>
                  See your bus move in real time! Stay updated with precise location tracking.
                </p>
              </div>
            </div>

            {/* Card 3: SOS ALERT */}
            <div
              className="glass-panel hover-scale"
              style={{
                display: "flex",
                gap: "20px",
                padding: "28px",
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                textAlign: "left",
                borderRadius: "14px"
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "12px",
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0f172a",
                  flexShrink: 0
                }}
              >
                <div style={{
                  border: "2px solid #0f172a",
                  borderRadius: "50%",
                  padding: "4px",
                  fontSize: "10px",
                  fontWeight: "800",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "28px",
                  height: "28px"
                }}>SOS</div>
              </div>
              <div>
                <h4 style={{ fontSize: "17px", fontWeight: "700", color: "#0f172a", marginBottom: "6px" }}>
                  SOS ALERT
                </h4>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.4" }}>
                  Safety first! Instantly send emergency alerts and get quick assistance when needed.
                </p>
              </div>
            </div>

            {/* Card 4: Stops & Routes */}
            <div
              className="glass-panel hover-scale"
              style={{
                display: "flex",
                gap: "20px",
                padding: "28px",
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                textAlign: "left",
                borderRadius: "14px"
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "12px",
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0f172a",
                  flexShrink: 0
                }}
              >
                <Bus size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: "17px", fontWeight: "700", color: "#0f172a", marginBottom: "6px" }}>
                  Stops & Routes
                </h4>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.4" }}>
                  Navigate smarter! Explore all available stops and choose the best route for your journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Dark Modern Contact Footer (mirrors screenshot footer perfectly) */}
      <footer style={{ backgroundColor: "#000000", color: "#ffffff", padding: "50px 5% 30px", marginTop: "auto", textAlign: "left" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
          <h2 style={{ color: "#ffffff", fontSize: "22px", fontWeight: "700", marginBottom: "32px", fontFamily: "var(--font-heading)" }}>
            Contact-us
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "50px", marginBottom: "40px" }} className="responsive-footer-grid">
            {/* About Us section */}
            <div>
              <h5 style={{ textTransform: "uppercase", fontSize: "13px", letterSpacing: "1px", color: "#00cc66", marginBottom: "16px", fontWeight: "700" }}>
                About Us
              </h5>
              <p style={{ color: "#94a3b8", fontSize: "13px", lineHeight: "1.6", maxWidth: "480px" }}>
                A real-time bus tracking app for college students to view live bus locations, estimated arrival times, and routes, ensuring timely transportation and enhancing campus commuting convenience.
              </p>
            </div>

            {/* Contact details */}
            <div>
              <h5 style={{ textTransform: "uppercase", fontSize: "13px", letterSpacing: "1px", color: "#00cc66", marginBottom: "16px", fontWeight: "700" }}>
                Contact
              </h5>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "13px", color: "#94a3b8" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Phone size={14} color="#00cc66" /> +91 9999999999
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Mail size={14} color="#00cc66" /> griet@gmail.com
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <MapPinCheck size={14} color="#00cc66" /> Bachupally, Hyderabad, India
                </li>
              </ul>
            </div>
          </div>

          {/* Dotted border box credits */}
          <div
            style={{
              border: "1px dashed rgba(255, 255, 255, 0.2)",
              padding: "16px",
              textAlign: "center",
              fontSize: "12px",
              color: "#cbd5e1",
              borderRadius: "8px"
            }}
          >
            Moving is run by bus administration. TRACK IT, RIDE IT, ARRIVE IT 🚌💨
          </div>
        </div>
      </footer>
    </div>
  );
}
