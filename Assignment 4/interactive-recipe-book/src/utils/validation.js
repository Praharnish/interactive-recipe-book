import validator from "validator";

export const validateRecipeEmail = (email) => {
  return validator.isEmail(email);
};
