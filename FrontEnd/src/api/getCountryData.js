export async function getCountryData() {
  const url = "https://restcountries.com/v3.1/all?fields=name,flag,capital";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch country data");
  }

  const data = await response.json();
  return data;
}
