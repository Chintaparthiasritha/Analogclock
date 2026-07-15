
import React, { useEffect, useState } from "react";
import "./app.css";

const App = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval); // Cleanup the interval on component unmount
  }, []);

  const getRotationDegrees = () => {
    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours();

    return {
      secondDeg: (seconds / 60) * 360 + 90, // Add 90 degrees to account for initial CSS rotation
      minuteDeg: (minutes / 60) * 360 + (seconds / 60) * 6 + 90,
      hourDeg: (hours / 12) * 360 + (minutes / 60) * 30 + 90,
    };
  };

  const { secondDeg, minuteDeg, hourDeg } = getRotationDegrees();

  return (
    <div className="clock">
      <div className="center"></div>
      <div
        className="hand second"
        style={{ transform: `translate(-50%, -50%) rotate(${secondDeg}deg)` }}
      ></div>
      <div
        className="hand minute"
        style={{ transform: `translate(-50%, -50%) rotate(${minuteDeg}deg)` }}
      ></div>
      <div
        className="hand hour"
        style={{ transform: `translate(-50%, -50%) rotate(${hourDeg}deg)` }}
      ></div>
    </div>
  );
};

export default App;
