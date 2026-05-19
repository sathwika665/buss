import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";

// Predefined waypoints for the LB Nagar -> College Route (Hyderabad coordinates)
export const LBNAGAR_ROUTE = [
  [17.3460, 78.5510], // LB Nagar Metro Station (Start)
  [17.3540, 78.5450], // Kamineni Hospital
  [17.3620, 78.5380], // LB Nagar NH65 Crossing
  [17.3690, 78.5250], // Dilsukhnagar Metro Station
  [17.3750, 78.5080], // Moosarambagh
  [17.3790, 78.4950], // Malakpet
  [17.3820, 78.4850], // Chaderghat
  [17.3850, 78.4780], // Koti
  [17.3910, 78.4900], // Kachiguda
  [17.4020, 78.5030], // Nallakunta
  [17.4100, 78.5130], // Vidyanagar
  [17.4180, 78.5240], // Osmania University
  [17.4220, 78.5300], // College Campus (End)
];

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "bustracking-dfce2",
};

let app = null;
let database = null;
let isFirebaseAvailable = false;

// Check if credentials are correct and initialize
if (
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY" &&
  firebaseConfig.databaseURL &&
  firebaseConfig.databaseURL !== "YOUR_FIREBASE_DATABASE_URL"
) {
  try {
    app = initializeApp(firebaseConfig);
    database = getDatabase(app);
    isFirebaseAvailable = true;
    console.log("Firebase initialized successfully with RTDB.");
  } catch (error) {
    console.error("Firebase connection initialization failed:", error);
  }
} else {
  console.warn(
    "Firebase credentials missing or using placeholders. Running in Demo/Simulator fallback mode."
  );
}

/**
 * Subscribes to the real-time GPS data inside Firebase database (/GPS)
 * If Firebase is unavailable, it gracefully handles it.
 * @param {Function} onUpdate - callback containing { lat, lng, speed, sos }
 * @returns {Function} unsubscribe function
 */
export function subscribeToFirebaseGPS(onUpdate) {
  if (!isFirebaseAvailable || !database) {
    return () => {};
  }

  const gpsRef = ref(database, "GPS");
  const unsubscribe = onValue(
    gpsRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        onUpdate({
          lat: parseFloat(data.lat) || 17.3460,
          lng: parseFloat(data.lng) || 78.5510,
          speed: parseFloat(data.speed) || 0.0,
          sos: parseInt(data.sos, 10) || 0,
          isLive: true,
        });
      }
    },
    (error) => {
      console.error("Firebase read error:", error);
    }
  );

  return unsubscribe;
}

/**
 * Custom simulator function that mimics real-time coordinate updates
 * along the LB Nagar route waypoints at periodic intervals.
 * @param {Function} onUpdate - callback containing { lat, lng, speed, sos }
 * @param {Object} options - control parameters { intervalMs, startSosAtStep }
 * @returns {Function} stopSimulation function
 */
export function startRouteSimulation(onUpdate, options = {}) {
  const { intervalMs = 3000, startSosAtStep = null } = options;
  let currentIndex = 0;
  
  const tick = () => {
    const [lat, lng] = LBNAGAR_ROUTE[currentIndex];
    
    // Simulate some realistic speed (30km/h - 60km/h) with slight randomness
    // If we reach the end, speed drops to 0
    const isAtEnd = currentIndex === LBNAGAR_ROUTE.length - 1;
    const baseSpeed = isAtEnd ? 0.0 : 42.5;
    const speed = baseSpeed > 0 ? +(baseSpeed + (Math.random() * 8 - 4)).toFixed(1) : 0;
    
    // Determine SOS state (active if matching index)
    const sos = startSosAtStep !== null && currentIndex >= startSosAtStep ? 1 : 0;
    
    onUpdate({
      lat,
      lng,
      speed,
      sos,
      isLive: false,
      step: currentIndex,
      totalSteps: LBNAGAR_ROUTE.length,
    });
    
    currentIndex = (currentIndex + 1) % LBNAGAR_ROUTE.length;
  };

  // Run immediate first tick
  tick();
  
  const timer = setInterval(tick, intervalMs);
  return () => clearInterval(timer);
}

export { isFirebaseAvailable };
