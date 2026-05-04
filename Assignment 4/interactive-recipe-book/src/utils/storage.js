// Auther:   Harnish Prajapati, Krish Patel
// Purpose:  To get access to localstorage and storing the data.
// Refrunce: Chat-GPT



// storying the data as a json string in the localstorage.
export const saveFormDraft = (data) => {
  localStorage.setItem("formDraft", JSON.stringify(data));
};

// lode the stored data form.
export const loadFormDraft = () => {
  const saved = localStorage.getItem("formDraft");
if(saved){
        try{
            return JSON.parse(saved);   //Parse the string back to an object
        }catch(err){
            console.error('Error parsing saved form data: ', err);
            return {};
        }
    }
    return {};  // No draft --> means empty object};
};

// To clear the draft from from the localstorage.
export const clearFormDraft = () => {
  localStorage.removeItem("formDraft");
};


// for favourites
export const normalizeFavorites = (favorites) => {
  const baseTime = Date.now();

  return (favorites || []).map((favorite, index) => {
    if (typeof favorite === "object" && favorite !== null) {
      return {
        id: favorite.id,
        favoritedAt: favorite.favoritedAt || new Date().toISOString(),
      };
    }

    return {
      id: favorite,
      favoritedAt: new Date(baseTime + index).toISOString(),
    };
  });
};

export const saveFavorites = (favorites) => {
  localStorage.setItem("favorites", JSON.stringify(normalizeFavorites(favorites)));

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("favorites-updated"));
  }
};

export const loadFavorites = () => {
  const saved = localStorage.getItem("favorites");

  if (!saved) {
    return [];
  }

  try {
    return normalizeFavorites(JSON.parse(saved));
  } catch (err) {
    console.error("Error parsing saved favorites:", err);
    return [];
  }
};


