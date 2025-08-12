export const login = async (obj) => {
  try {
    const req = await fetch("http://3.65.206.192:4000/auth/seller/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(obj),
    });

    if (!req.ok) {
      const errorData = await req.json().catch(() => ({}));
      throw new Error(errorData.message || "Login amalga oshmadi");
    }

    const data = await req.json();
    console.log(data);

    localStorage.setItem("user", JSON.stringify(data.seller));
    localStorage.setItem("token", data.token);
    return data;
  } catch (error) {
    console.error("Login xatosi:", error.message);
    throw error;
  }
};

export const forgotPassword = async (email) => {
  try {
    const req = await fetch("http://3.65.206.192:4000/auth/forgot-password", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(email),
    });

    if (!req.ok) {
      const errorData = await req.json().catch(() => ({}));
      throw new Error(errorData.message || "Login amalga oshmadi");
    }
    const data = await req.json();
    return data;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};

export const resetPassword = async (obj) => {
  try {
    const req = await fetch("http://3.65.206.192:4000/auth/reset-password", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(obj),
    });

    if (!req.ok) {
      const errorData = await req.json().catch(() => ({}));
      throw new Error(errorData.message || "Login amalga oshmadi");
    }
    const data = await req.json();
    return data;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};
