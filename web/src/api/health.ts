
//export makes function abailable elsewhere
export async function getDbTime(): Promise<string> {
  const result: Promise<string> =
    fetch("/api/health") //fetch the api/health endpoint as defined in server.ts
      .then((r) => r.json()) // parse the response into a JSON
      .then((data) => data.dbTime) // extract dbTime ky value from object

  return result;
}
