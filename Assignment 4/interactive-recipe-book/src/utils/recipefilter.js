// Author: Harnish Prajapati, Krish Patel


export const filterRecipes = (recipes) => recipes; // just pass-through

export const sortRecipes = (recipes, order = 'asc') => {
  return [...recipes].sort((a, b) => {
    const valA = a.title.toLowerCase();
    const valB = b.title.toLowerCase();
    if (valA < valB) return order === 'asc' ? -1 : 1;
    if (valA > valB) return order === 'asc' ? 1 : -1;
    return 0;
  });
};

export const searchRecipes = (recipes, query) => {
  const q = query.toLowerCase();
  return recipes.filter(r => 
    r.title.toLowerCase().includes(q) || 
    r.ingredients.some(ing => ing.toLowerCase().includes(q))
  );
};

