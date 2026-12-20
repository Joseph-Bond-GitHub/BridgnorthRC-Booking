// Fetch the time of the database as a health check and refetch upon button press
import { useEffect, useState } from "react";
import { getDbTime } from "../api/health";

export default function HealthPage() {
  // useState: a value React remembers and redraws the screen when it changes
  const [dbTime, setDbTime] = useState("loading...");

  // useEffect with [] runs once, after the first draw
  useEffect(() => {
    getDbTime()
      .then((time) => setDbTime(time))
      .catch(() => setDbTime("error"))
  }, []);

  async function refreshDbTime() {
    setDbTime("Fetching");
    try {
      setDbTime(await getDbTime());
    } catch {
      setDbTime("error");
    }
  }

  return (
    <>
      <h1>Database time: {dbTime}</h1>
      <button onClick={refreshDbTime}>Check api/health</button>
    </>
  );
}
