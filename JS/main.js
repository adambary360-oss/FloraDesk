import {getWeatherByCity, getPlantsData  } from "./api.js";
import { affichageplante, form , Rechercher,affichagedemeteo } from "./affichage.js";
import { getStorege, setStorage } from "./storege.js";
import {modifier ,Supprimer} from "./modification.js"
import { renderDashboard } from "./dashboard.js";
const cataloge = document.getElementById("plants-grid")
let plants = getStorege() || [];
console.log(plants);
affichagedemeteo()
renderDashboard(plants)
affichageplante(cataloge,plants)
form()
modifier(cataloge,plants)
Supprimer(cataloge,plants)
renderDashboard(plants)
Rechercher ()