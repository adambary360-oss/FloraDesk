export function setStorage(plants){
    localStorage.setItem("plants",JSON.stringify(plants))
}
export function getStorege(){
    let plants = JSON.parse(localStorage.getItem("plants"))
    return plants}
export function setCity(city) {
  localStorage.setItem("city", city);
}

export function getCity() {
  return localStorage.getItem("city"); 
}