// Fetch all boats in the db when clicked
import { useEffect, useState } from "react";
import { getBoats } from "../api/boats";
import type { Boat } from "../objects/boatObject";
import { boatType } from "../objects/boatObject";
import '../App.css';

export default function BoatsListPage() {
  const [boats, setBoats] = useState<Array<Boat>>([])
  const [status, setStatus] = useState<"fetching" | "fetched" | "error">("fetching");

  // code for refresh button
  // async function refreshBoats() {
  //   setStatus("fetching");
  //   try {
  //     setBoats(await getBoats());
  //     setStatus("fetched");
  //   } catch {
  //     setStatus("error");
  //   }
  // }

  //
  useEffect(() => {
    //cancelled = request no longer needs to be fulfilled
    // e.g. user closed tab, switched page, refreshed etc.
    // This is called unmounting
    let cancelled = false;
    //get the data
    getBoats()
      .then((data) => {
        if (!cancelled) { //if process not cancelled then populate
          setBoats(data);
          setStatus("fetched");
        }
      })
      .catch(() => { //if not cancelled and couldnt populate then error must have ocurred
        if (!cancelled) {
          setStatus("error");
        }
      });
    // return statement is called by unmounting
    return (() => {
      cancelled = true;
    });
  }, []);

  return (
    <>
      <h2>Current boats are:</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>No. of seats</th>
            <th>Last rigged as: (sweep, scull)</th>
            <th>Weight class</th>
            <th>Steering modes</th>
            <th>Boat Type</th>
          </tr>
        </thead>
        <tbody>
          {boats.map((boat) => {
            return (
              <>
                <tr>
                  <td>{boat.name}</td>
                  <td>{boat.seats}</td>
                  <td>{boat.last_rigged_as}</td>
                  <td>{boat.average_crew_weight}</td>
                  <td>{boat.steering_mode.toString().replace("{", "").replace("}", "").replace(",", ", ")}</td>
                  <td>{boatType(boat.seats)}</td>
                </tr>
            </>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
/*Refresh button UI
{status == "error" && <p>Error, boats unavailable</p>}
{status == "fetching" && <p>Fetching boats...</p>}
{status == "fetched" &&
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>No. of Seats</th>
      </tr>
    </thead>
    <tbody>
      {boats.map((boat, equipment_id) => {
        return (
          <tr key={equipment_id}>
            <td>{boat.name}</td>
            <td>{boat.seats}</td>
          </tr>
        )
      })}
    </tbody>
  </table>
}
*/
