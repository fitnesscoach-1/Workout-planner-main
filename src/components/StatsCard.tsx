import React from "react";

export default function StatsCard() {
  return (
    <aside className="stats-card" role="complementary" aria-label="Today's stats">
      <div className="stats-row">
        <div>
          <div className="stat-value">520</div>
          <div className="stat-label">Calories</div>
        </div>
        <div>
          <div className="stat-value">30</div>
          <div className="stat-label">Minutes</div>
        </div>
        <div>
          <div className="stat-value">AI</div>
          <div className="stat-label">Tip of the day</div>
        </div>
      </div>
      <small className="stats-note">Recommended: 3 sets of squats</small>
    </aside>
  );
}
