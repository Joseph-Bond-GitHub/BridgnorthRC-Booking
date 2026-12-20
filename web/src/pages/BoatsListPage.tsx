// Fetch all boats in the db when clicked
import { useState } from "react";
import { getBoats } from "../api/boats";

export default function BoatsListPage() {
  const [boats, setBoats] = useState<Array<number | string>>(["Collecting boats"])

  async function refreshBoats() {
    setBoats(["Collecting boats..."])
    try {
      setBoats(await getBoats());
    } catch {
      setBoats(["error"]);
    }
  }

  return (
    <>
      <button onClick={refreshBoats}>Check for boats</button>
      <h2>Current boats are: {boats.join(" ,")}</h2>
    </>
  );
}
