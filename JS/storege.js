export function setStorage(plants){
    localStorage.setItem("plants",JSON.stringify(plants))
}
export function getStorege(){
    let plants = JSON.parse(localStorage.getItem("plants"))
    return plants}
