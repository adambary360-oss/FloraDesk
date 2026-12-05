import {getWeatherByCity, getPlantsData  } from "./api.js";
import { affichageplante, form , Rechercher,affichagedemeteo, filtrage } from "./affichage.js";
import { getStorege, setStorage } from "./storege.js";
import {modifier ,Supprimer} from "./modification.js"
import { renderDashboard } from "./dashboard.js";

const cataloge = document.getElementById("plants-grid")
let plants = await getPlantsData()
console.log(plants);
affichagedemeteo()
renderDashboard(plants)
affichageplante(cataloge,plants)
form(plants,cataloge)
modifier(cataloge,plants)
Supprimer(cataloge,plants)
Rechercher(plants,cataloge)
filtrage (plants,cataloge)