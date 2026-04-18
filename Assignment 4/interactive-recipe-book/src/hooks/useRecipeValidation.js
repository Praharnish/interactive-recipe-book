// Author: Harnish Prajapati, Krish Patel


import { validateRecipeEmail } from "../utils/validation";

const useRecipeValidation = () => {
  const validateEmail = (email) => {
    return validateRecipeEmail(email);
  };

  return {
    validateEmail,
  };
};

export default useRecipeValidation;


