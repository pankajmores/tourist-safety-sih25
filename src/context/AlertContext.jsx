import React, { createContext, useState } from "react";

export const AlertContext = createContext();

export function AlertProvider({ children }) {
  const [alerts, setAlerts] = useState([]);

  // Function to add a new alert
  const triggerPanic = (touristId, location) => {
    const newAlert = {
      id: alerts.length + 1,
      touristId,
      location,
      type: "PANIC",
      time: new Date().toLocaleTimeString(),
      status: "NEW",
    };
    setAlerts([newAlert, ...alerts]); // add latest first
  };

  return (
    <AlertContext.Provider value={{ alerts, triggerPanic }}>
      {children}
    </AlertContext.Provider>
  );
}
