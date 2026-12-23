
import React from "react";

export default function App() {
  const services = [
    { icon: "🏍️", name: "Motorcycle Ride", desc: "Book a motorcycle" },
    { icon: "🚗", name: "Car Ride", desc: "Travel comfortably" },
    { icon: "📦", name: "Parcel Delivery", desc: "Send packages" },
    { icon: "🛒", name: "Food & Grocery", desc: "Order essentials" },
  ];

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "#f4f7f5",
      minHeight: "100vh",
      color: "#18352a"
    }}>
      <header style={{
        background: "#087c45",
        color: "white",
        padding: "25px 20px",
        borderRadius: "0 0 25px 25px"
      }}>
        <h1 style={{ margin: 0, fontSize: 30 }}>LanaoGo</h1>
        <p>Go anywhere. Deliver anything.</p>
        <p style={{ fontSize: 13 }}>📍 Lanao del Norte, Philippines</p>
      </header>

      <main style={{ padding: 20 }}>
        <h2>Hello! Where are you going?</h2>

        <div style={{
          background: "white",
          padding: 18,
          borderRadius: 15,
          marginTop: 15,
          boxShadow: "0 2px 10px #00000010"
        }}>
          <p>📍 Pickup location</p>
          <input
            placeholder="Enter pickup location"
            style={inputStyle}
          />
          <p>🏁 Destination</p>
          <input
            placeholder="Where to?"
            style={inputStyle}
          />
          <button style={buttonStyle}>
            Find a Ride
          </button>
        </div>

        <h2 style={{ marginTop: 30 }}>Our Services</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14
        }}>
          {services.map((service) => (
            <div key={service.name} style={{
              background: "white",
              padding: 18,
              borderRadius: 15,
              boxShadow: "0 2px 10px #00000010"
            }}>
              <div style={{ fontSize: 35 }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: 16 }}>
                {service.name}
              </h3>
              <p style={{ fontSize: 12, color: "#777" }}>
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 30,
          background: "#e0f2e8",
          padding: 20,
          borderRadius: 15
        }}>
          <h3>Welcome to LanaoGo!</h3>
          <p>
            Your local ride and delivery companion
            across Lanao del Norte.
          </p>
        </div>
      </main>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: 14,
  border: "1px solid #ddd",
  borderRadius: 10,
  fontSize: 15,
  marginBottom: 12
};

const buttonStyle = {
  width: "100%",
  padding: 15,
  background: "#087c45",
  color: "white",
  border: "none",
  borderRadius: 10,
  fontSize: 16,
  fontWeight: "bold",
  marginTop: 10
};
