
import { getPlantsData, getWeatherByCity } from "./api.js";
import { getStorege, setStorage, getCity, setCity } from "./storege.js";

function plantsrender(plants, cataloge) {
  if (!cataloge || !plants) return;
  cataloge.innerHTML = ""
  plants.forEach(plant => {
    const cart = document.createElement("div");
    cart.className =
      "rounded-2xl bg-white border border-slate-200/80 overflow-hidden flex flex-col justify-between";

    const isCritical = Number(plant.quantite) <= 5;
    const criticalBadge = isCritical
      ? `<span class="rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-500">Stock critique</span>`
      : "";

    const imageSrc = plant.image;

    cart.innerHTML = `
    <div>
    <img
    src="${imageSrc}"
    alt="${plant.name}"
    class="w-full h-40 object-cover bg-slate-100"
    />
    
    <div class="p-4">
    <h3 class="text-sm font-bold text-slate-900 truncate">${plant.name}</h3>
    <p class="text-[11px]  text-slate-400 truncate">${plant.scientificName || ""}</p>
    
    <div class="mt-2.5 flex flex-wrap gap-1.5">
    <span class=" px-2 py-0.5 text-[10px] font-medium text-slate-600">
    ${plant.category}
    </span>
    <span class="0 px-2 py-0.5 text-[10px] font-medium text-slate-600">
    ${plant.exposition}
    </span>
    ${criticalBadge}
    </div>
    </div>
    </div>
    
    <div class="px-4 pb-4 pt-1">
        <div class="flex items-center justify-between text-xs pb-3  border-slate-100">
        <span class="text-slate-500">${plant.quantity} unités</span>
        <span class="font-bold text-slate-900">${plant.price} DH</span>
        </div>
        
        <div class="mt-3 grid grid-cols-2 gap-2">
        <button
        type="button"
        data-action="edit"
        data-id="${plant.id}"
        class="py-1.5 text-xs font-medium text-slate-700">
        Modifier
        </button>
        <button
        type="button"
        data-action="delete"
        data-id="${plant.id}"
        class=" py-1.5 text-xs font-medium text-rose-500">
        Supprimer
        </button>
        </div>
        </div>
        `;

    cataloge.appendChild(cart);
  });
}
export async function affichageplante(cataloge, plants) {
  if (plants.length === 0) {plants = await getPlantsData();};
  plantsrender(plants, cataloge)



}
export function form(plants, cataloge) {
  const btnaddplant = document.getElementById("btnaddplant")
  const frombox = document.getElementById("formbox")
  const addplantmodal = document.getElementById("addplantmodal")
  const closemodalbtn = document.getElementById("closemodale")
  const nameInput = document.getElementById("plant-name");
  const scientificInput = document.getElementById("plant-scientific");
  const categorySelect = document.getElementById("plant-category");
  const expositionSelect = document.getElementById("plant-exposition");
  const wateringSelect = document.getElementById("plant-watering");
  const priceInput = document.getElementById("plant-price");
  const quantityInput = document.getElementById("plant-quantity");
  const imageInput = document.getElementById("plant-image");
  if (btnaddplant) {


    btnaddplant.addEventListener("click", (e) => {
      addplantmodal.showModal()
    })
    closemodalbtn.addEventListener("click", (e) => {
      addplantmodal.close()
    })
    addplantmodal.addEventListener("click", (e) => {
      if (e.target === addplantmodal) {
        addplantmodal.close()
      }
    })
    frombox.addEventListener("click", (e) => {
      e.stopPropagation();
    });
    addplantmodal.addEventListener("submit", (e) => {
      e.preventDefault()
      const name = nameInput.value.trim();
      const scientificName = scientificInput.value.trim();
      const category = categorySelect.value;
      const exposition = expositionSelect.value;
      const watering = wateringSelect.value;
      const price = Number(priceInput.value);
      const quantity = Number(quantityInput.value);
      const image = imageInput.value.trim();
      const RULES = {
        name: /^[A-Za-zÀ-ÿ\s'-]{2,50}$/,
        scientificName: /^[A-Z][a-zà-ÿ]+\s[a-zà-ÿ]+$/,
        category: /^\S/,
        exposition: /^\S/
        , watering: /^\S/,
        price: /^\d+(\.\d{1,2})?$/,
        quantity: /^\d+$/,
        image: /^(https?:\/\/\S+)?$/i,
      };
      if (!RULES.name.test(name)) {
        alert("le nom est faux")
        return
      };
      if (!RULES.scientificName.test(scientificName)) {
        alert("le scientificName est faux")
        return

      };
      if (!RULES.category.test(category)) {
        alert("le category est faux")
        return
      };
      if (!RULES.exposition.test(exposition)) {
        alert("le exposition est faux")
        return
      };
      if (!RULES.watering.test(watering)) {
        alert("le watering est faux")
        return
      };
      if (!RULES.price.test(price)) {
        alert("le price est faux")
        return
      };
      if (!RULES.quantity.test(quantity)) {
        alert("le quantity est faux")
        return
      };
      if (!RULES.image.test(image)) {
        alert("le image est faux")
        return
      };

      getStorege()
      let existe = false
      plants.forEach(plant => {
        if (plant.name === name) { existe = true };
      });
      if (existe) {
        alert("Cette plante existe déjà dans l'inventaire !");
        return
      };
      const defoltimg = "./leaf.png"
      const item = {
        "id": Date.now(),
        "name": name,
        "scientificName": scientificName,
        "category": category,
        "exposition": exposition,
        "watering": watering,
        "quantity": quantity,
        "price": price,
        "image": image || defoltimg
      }
      console.log(item);
      plants.push(item)
      setStorage(plants)
affichageplante(cataloge, plants);
addplantmodal.close();    }
    )
  }
}
export async function affichagedemeteo() {
  const section = document.getElementById("nav-meteo");
  if (!section) return;
  const citySelect = document.getElementById("city-select");
  const loadingEl = document.getElementById("weather-loading");
  const errorEl = document.getElementById("weather-error");
  const cardEl = document.getElementById("weather-card");
  const cityLabelEl = document.getElementById("weather-city-label");
  const tempEl = document.getElementById("weather-temp");
  const descEl = document.getElementById("weather-desc");
  const iconEl = document.getElementById("weather-icon");
  const windEl = document.getElementById("weather-wind");
  const rainEl = document.getElementById("weather-rain");
  if (!citySelect || !loadingEl || !errorEl || !cardEl) return;
  async function load(city) {
    if (!city) return;

    setCity(city);
    setState("loading");

    try {
      const weather = await getWeatherByCity(city);
      render(weather);
    } catch (err) {
      console.error("Météo :", err.message);
      setState("error");
    }
  }
  const WEATHER = {
    0: ["Ciel dégagé", "☀️"],
    1: ["Plutôt dégagé", "🌤️"],
    2: ["Partiellement nuageux", "⛅"],
    3: ["Couvert", "☁️"],
    45: ["Brouillard", "🌫️"],
    48: ["Brouillard givrant", "🌫️"],
    51: ["Bruine légère", "🌦️"],
    53: ["Bruine modérée", "🌦️"],
    55: ["Bruine forte", "🌧️"],
    56: ["Bruine verglaçante", "🌧️"],
    57: ["Bruine verglaçante forte", "🌧️"],
    61: ["Pluie légère", "🌦️"],
    63: ["Pluie modérée", "🌧️"],
    65: ["Pluie forte", "🌧️"],
    66: ["Pluie verglaçante", "🌧️"],
    67: ["Pluie verglaçante forte", "🌧️"],
    71: ["Neige légère", "🌨️"],
    73: ["Neige modérée", "🌨️"],
    75: ["Neige forte", "❄️"],
    77: ["Grains de neige", "🌨️"],
    80: ["Averses légères", "🌦️"],
    81: ["Averses modérées", "🌧️"],
    82: ["Averses violentes", "⛈️"],
    85: ["Averses de neige", "🌨️"],
    86: ["Averses de neige fortes", "❄️"],
    95: ["Orage", "⛈️"],
    96: ["Orage avec grêle", "⛈️"],
    99: ["Orage avec forte grêle", "⛈️"],
  };
  function setState(state) {
    loadingEl.classList.toggle("hidden", state !== "loading");
    errorEl.classList.toggle("hidden", state !== "error");
    cardEl.classList.toggle("hidden", state !== "ready");
  }
  function render(w) {
    const [desc, icon] = WEATHER[w.code] || ["Conditions inconnues", "🌡️"];

    cityLabelEl.textContent = `CONDITIONS ACTUELLES · ${w.city.toUpperCase()}`;
    tempEl.textContent = `${w.temp}°C`;
    descEl.textContent = desc;
    iconEl.textContent = icon;
    windEl.textContent = `💨 Vent ${w.wind} km/h`;
    rainEl.textContent = `💧 Pluie ${Number(w.rain).toFixed(1)} mm`;

    setState("ready");
  }

  let city = getCity() || "safi"

  load(city)

  citySelect.addEventListener("change", () => load(citySelect.value));

  document.getElementById("btn-state-loading")?.addEventListener("click", () => setState("loading"));
  document.getElementById("btn-state-error")?.addEventListener("click", () => setState("error"));
  document.getElementById("btn-state-retry")?.addEventListener("click", () => load(citySelect.value));


}
export async function filtrage(plants, cataloge) {
  const filtercategory = document.getElementById("filtercategory");
  const sortselect = document.getElementById("sortselect");
  if (!sortselect || !filtercategory || !cataloge) return;

  function update() {
    const category = filtercategory.value;
    const sort = sortselect.value;
    const source = [...plants];
console.log(category);

    const list = category ? source.filter((plant) => plant.category === category): [...source];

      if (sort === "name-desc") {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === "price-asc") {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === "price-desc") {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sort === "qty-asc") {
      list.sort((a, b) => Number(a.quantity) - Number(b.quantity));
    } else if (sort === "qty-desc") {
      list.sort((a, b) => Number(b.quantity) - Number(a.quantity));
    } else {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    affichageplante(cataloge, list);
  }

  filtercategory.addEventListener("change", update);
  sortselect.addEventListener("change", update);
}
export function filtragerecherch(plants, cataloge) {
  const searchInput = document.getElementById("search-input");
  const filtercategory = document.getElementById("filtercategory");
  const sortselect = document.getElementById("sortselect");

  if (!cataloge) return;

  let timer = null;

  function all() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const category = filtercategory?.value || "";
    const sort = sortselect?.value || "name-asc";

    let list = [...plants];

    if (category) {
      list = list.filter((plant) => plant.category === category);
    }

    if (query) {
      list = list.filter(
        (plant) =>
          (plant.name || "").toLowerCase().includes(query) ||
          (plant.scientificName || "").toLowerCase().includes(query)
      );
    }

    if (sort === "name-desc") {
      list.sort((a, b) =>
        b.name.localeCompare(a.name, "fr", { sensitivity: "base" })
      );
    } else if (sort === "price-asc") {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === "price-desc") {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sort === "qty-asc") {
      list.sort((a, b) => Number(a.quantity) - Number(b.quantity));
    } else if (sort === "qty-desc") {
      list.sort((a, b) => Number(b.quantity) - Number(a.quantity));
    } else {
      list.sort((a, b) =>
        a.name.localeCompare(b.name, "fr", { sensitivity: "base" })
      );
    }

    if (!list.length) {
      cataloge.innerHTML = `<p class="col-span-full py-10 text-center text-sm text-slate-400">
        Aucune plante trouvée
      </p>`;
      return;
    }

    plantsrender(list, cataloge);
  }

  filtercategory?.addEventListener("change", all);
  sortselect?.addEventListener("change", all);

  searchInput?.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(all, 200);
  });
}