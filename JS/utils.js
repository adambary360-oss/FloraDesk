export const RULES = {
  name: /^[A-Za-zÀ-ÿ\s'-]{2,50}$/,
  scientificName: /^[A-Z][a-zà-ÿ]+\s[a-zà-ÿ]+$/,
  category: /^\S/, exposition: /^\S/, watering: /^\S/,
  price: /^\d+(\.\d{1,2})?$/,
  quantity: /^\d+$/,
  image: /^(https?:\/\/\S+)?$/i,
};