import type { Boat } from "../objects/boatInterface";

export async function getBoats(): Promise<Boat[]> {
  const result: Promise<Boat[]> =
    fetch("/api/boats")
      .then((r) => r.json()) //turn into json
      .then((data) => data.boats) //extract Boats array from data
  return result;
}
