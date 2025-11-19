"use client";
import { useState, useEffect } from "react";

const useTime = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000); // Update every second

    // Cleanup function to clear the interval
    return () => clearInterval(intervalId);
  }, []); // Empty dependency array ensures effect runs only once on mount and cleans up on unmount

  return { time };
};

export default useTime;
