

export function affichageplante() {
    const cataloge = document.getElementById("plants-grid")
    const data = getPlantsData("./data/data.json")
    if (!data || !cataloge) {
        console.log("WALLO");
        return
    }
    console.log("kain");
    
}
