/**
 * This interface represents the standard response returned by greeting or other playful functions.
*/

interface HelloResponse {
  success: boolean;
  message: string;
}

/**
 * The hello() function takes in an optional name as a string and returns a HelloResponse object with a success boolean and greeting as the message's value.
 * @param {string} name - An optional name to greet.
 * @returns {HelloResponse} A HelloResponse object greeting the person.
 * @readonly Exposes the function as an NDC function (the function should only query data without making modifications)
 */
export function hello(name?: string): HelloResponse {
  return {
    success: true,
    message: `hello ${name ?? "world"}`,
  };
}

/**
 * The complimentPerson() function pretends to improve a person's day by giving them a compliment.
 * @param {string} name - An optional name of the person to compliment.
 * @returns {HelloResponse} A HelloResponse object with a positive message.
 */
export function complimentPerson(name?: string): HelloResponse {
  return {
    success: true,
    message: `You're doing great today, ${name ?? "friend"}!`,
  };
}


interface GeoData {
  results: { latitude: number; longitude: number }[];
}

export interface WeatherData {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  hourly_units: {
    time: string;
    temperature_2m: string;
  };
  hourly: {
    time: string[]; // ISO 8601 timestamps
    temperature_2m: number[];
  };
}


/**
 * Calls Open-Meteo API to fetch weather information for the given city and date
 * @param {string} city - City name
 * @param {string} date - Date in YYYY-MM-DD format
 * @returns {Promise<WeatherData>} A Promise resolving to weather data
 * @readonly
 */
export async function getWeatherByCityAndDate(city: string, date: string): Promise<WeatherData> {
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      city
    )}`
  );
  const geoData = (await geoResponse.json()) as GeoData;

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("City not found.");
  }

  const { latitude, longitude } = geoData.results[0];

  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&start_date=${date}&end_date=${date}&hourly=temperature_2m,precipitation&timezone=auto`
  );
  const weatherData = (await weatherResponse.json()) as WeatherData;

  return weatherData;
}