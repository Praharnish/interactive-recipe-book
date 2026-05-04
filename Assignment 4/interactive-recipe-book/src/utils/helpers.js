// Author: Harnish Prajapati, Krish Patel


export const splitIngredients = (ingredients) => {
  return ingredients
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item !== "");
};


