
import { getPlantsData } from "./api.js";
import { modifier } from "./modification.js";
import { getStorege, setStorage } from "./storege.js";

const cataloge = document.getElementById("plants-grid")

let plants = getStorege() || [];
affichageplante(cataloge)
form()
export async function affichageplante(cataloge) {
  if (plants.length === 0) {    
     plants =await getPlantsData();
    console.log(plants,"fetsh");};
    console.log("data");
    
  
  if (!cataloge || !plants)return;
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
function form(){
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
    getStorege()
      let existe = false
    plants.forEach(plant => {
      if(plant.name === name){existe = true};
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
    affichageplante(cataloge)
  }
  )
}
}
modifier(cataloge,plants)