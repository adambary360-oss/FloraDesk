import { getStorege, setStorage } from "./storege.js";

export async function getPlantsData() {
  try {
    const response = await fetch("data/data.json");
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status} lors du chargement de ${url}`);
    }

    const data = await response.json();
    let plants = getStorege()
if (!plants) {
  plants = data.plants 
}    
    setStorage(plants)
    return plants
  } catch (error) {
    console.error("Erreur chargement données :", error.message);
  }
}



export async function getWeatherByCity(name) {
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=fr&format=json`
  );
  const geo = await geoRes.json();
  const city = geo.results?.[0];
  if (!city) throw new Error("Ville introuvable");

  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=auto`
  );
  if (!res.ok) throw new Error("Météo indisponible");
  const data = await res.json();
  const c = data.current;
console.log({    city: city.name,         
    country: city.country,   
    population: city.population,
    timezone: city.timezone,
    temp: Math.round(c.temperature_2m),
    wind: Math.round(c.wind_speed_10m),
    rain: c.precipitation,
    code: c.weather_code,});

  return {
    city: city.name,         
    country: city.country,   
    population: city.population,
    timezone: city.timezone,
    temp: Math.round(c.temperature_2m),
    wind: Math.round(c.wind_speed_10m),
    rain: c.precipitation,
    code: c.weather_code,
  };
}