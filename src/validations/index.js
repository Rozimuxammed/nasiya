export const security = (obj) => {
  if (obj.email === "" || obj.email.length === 0) {
    return {
      target: "email",
      message: "Iltimos loginni kiriting!",
    };
  }
  if (obj.password === "" || obj.password.length === 0) {
    return {
      target: "password",
      message: "Iltimos parolni kiriting!",
    };
  }
  return false;
};
