// This file contains the actual UI code
import { useEffect, useState } from "react";
import { getDBTime } from "./api/health";

export default function App() {
  // useState: a value React remembers and redraws the screen when it changes
  const [dbTime, setDbTime] = useState("loading...");

  // useEffect with [] runs once, after the first draw
  useEffect(() => {
    getDBTime()
      .then((time) => setDbTime(time))
      .catch(() => setDbTime("error"))
  }, []);

  async function refreshDbTime() {
    setDbTime("Fetching");
    try {
      setDbTime(await getDBTime());
    } catch {
      setDbTime("error");
    }
  }

  return ( // <> needed to maintain hierarchy of elements when several adjacent elements used
    <>
      <h1>Database time: {dbTime}</h1>
      <button onClick={refreshDbTime}>Check api/health </button>
    </>
  );
}
