import React from "react";
import StatsCard from "../components/StatsCard";
import "./Homepage.css";

export default function Homepage() {
  return (
    <main className="homepage">
      {/* Hero content container */}
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">FITNESS WITH SHAHZAD</h1>
<p className="hero-subtitle">
  <span className="color-1">TRAIN SMART</span>
  <span className="color-2">EAT SMART</span>
  <span className="color-3">TRANSFORM YOUR BODY</span>
</p>

          <div className="hero-ctas">
            <button className="btn btn-primary">Start Workout</button>
            <button className="btn btn-outline">Create Diet Plan</button>
          </div>
        </div>

        {/* Floating stats card */}
        <StatsCard />
      </div>
    </main>
  );
}
