import { setStorage } from "./storege.js";
export async function getPlantsData() {
  try {
    const response = await fetch("data/data.json");
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status} lors du chargement de ${url}`);
    }

    const data = await response.json();
    let plants = data.plants 
    setStorage(plants)
  } catch (error) {
    console.error("Erreur chargement données :", error.message);
  }
}


export async function getWeather(city) {
    console.log(city);
    
  try {
    const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
    if (!res.ok) throw new Error("Ville introuvable");

    const data = await res.json();
    console.log(data);
    
    const current = data.current_condition[0];
console.log(data);

console.log({
    temp: current.temp_C,            
    wind: current.windspeedKmph,      
    rain: current.precipMM,           
    desc: current.weatherDesc[0].value 
}
);

  }
   catch (err) {
    console.error(err.message);
  }
}

