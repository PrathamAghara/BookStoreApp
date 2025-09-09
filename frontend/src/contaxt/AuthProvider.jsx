import React, { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  let parsedUser = undefined;

  try {
    const storedUser = localStorage.getItem("Users");
    if (storedUser && storedUser !== "undefined") {
      parsedUser = JSON.parse(storedUser);
    }
  } catch (error) {
    console.error("Invalid JSON in localStorage for 'Users':", error);
    localStorage.removeItem("Users"); // optional: clear corrupted value
  }

  const [authUser, setAuthUser] = useState(parsedUser);

  return (
    <AuthContext.Provider value={[authUser, setAuthUser]}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
