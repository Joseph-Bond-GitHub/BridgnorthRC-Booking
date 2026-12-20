
export async function getBoats(): Promise<string[]> {
  const result: Promise<string[]> =
    fetch("/api/boats")
      .then((r) => r.json())
      .then((data) => data.boats.map((b) => b.name)); //export the data to a usable list
  return result;
}
