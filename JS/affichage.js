
import { getPlantsData } from "./api.js";

export async function affichageplante() {
    const cataloge = document.getElementById("plants-grid")
    const data = await getPlantsData()

    if (!cataloge || !data) {console.log("WALLO");};
    cataloge.innerHTML = ""
    const plants = await data.plants
    plants.forEach(plant => {
const cart = document.createElement("div");
    cart.className =
      "rounded-2xl bg-white border border-slate-200/80 overflow-hidden flex flex-col justify-between";

    const isCritical = Number(plant.quantite) <= 5;
    const criticalBadge = isCritical
      ? `<span class="rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-500">Stock critique</span>`
      : "";

    const imageSrc =
      plant.image ;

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

const btnaddplant = document.getElementById("btnaddplant")
const addplantmodal = document.getElementById("addplantmodal")

btnaddplant.addEventListener("click",(e)=>{
addplantmodal.showModal()
})