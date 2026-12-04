import { affichageplante } from "./affichage.js";
import { setStorage } from "./storege.js";
export function modifier(cataloge, plants) {
    if (!cataloge) {
        return
    }
    cataloge.addEventListener("click", (e) => {
        
        const editBtn = e.target.closest('button[data-action="edit"]');
        console.log(editBtn);
        
        if (!editBtn) return;
        const frombox        = document.getElementById("editformbox");
        const editplantmodal = document.getElementById("editplantmodal");
        const closemodalbtn  = document.getElementById("closeeditmodale");
        const nameInput       = document.getElementById("edit-plant-name");
        const scientificInput = document.getElementById("edit-plant-scientific");
        const categorySelect  = document.getElementById("edit-plant-category");
        const expositionSelect= document.getElementById("edit-plant-exposition");
        const wateringSelect  = document.getElementById("edit-plant-watering");
        const priceInput      = document.getElementById("edit-plant-price");
        const quantityInput   = document.getElementById("edit-plant-quantity");
        const imageInput      = document.getElementById("edit-plant-image");
        
        editplantmodal.showModal()
        
        
        editBtn.addEventListener("click", (e) => {
        })
        closemodalbtn.addEventListener("click", (e) => {
            editplantmodal.close()
        })
        editplantmodal.addEventListener("click", (e) => {
            if (e.target === editplantmodal) {
                editplantmodal.close()
            }
        })
        frombox.addEventListener("click", (e) => {
            e.stopPropagation();
        });
        const id = editBtn.dataset.id
        const p  = plants.find(plant => plant.id === id);
        
        nameInput.value = p.name
        scientificInput.value = p.scientificName
        categorySelect.value = p.category
        expositionSelect.value = p.exposition
        wateringSelect.value = p.watering
        priceInput.value = p.price
        quantityInput.value = p.quantity
        imageInput.value = p.image
        console.log(p);
        editplantmodal.addEventListener("submit",(e)=>{
            e.preventDefault()
            p.name = nameInput.value
            p.scientificName = scientificInput.value
            p.category = categorySelect.value
            p.exposition = expositionSelect.value
            p.watering = wateringSelect.value
            p.price = priceInput.value
            p.quantity = quantityInput.value
            p.image = imageInput.value
            const index = plants.findIndex((p) => p.id === id);  
            plants[index] = p
            setStorage(plants);
            affichageplante(cataloge);
            editplantmodal.close()
            
        })
        
        
    })
}
export function Supprimer(cataloge, plants) {
    
    if (!cataloge) {
        return
    }
    cataloge.addEventListener("click", (e) => {
        
        const suprimerbtn = e.target.closest('button[data-action="delete"]');
        console.log(suprimerbtn);
        
        if (!suprimerbtn) return;
        const id = suprimerbtn.dataset.id
        
        const index = plants.findIndex((p) => p.id === id);  
        
        plants.splice(index,1)
        setStorage(plants); 
        affichageplante(cataloge);
    })
}
