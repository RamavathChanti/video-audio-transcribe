import { createContext, useContext, useState } from "react";
// import {useNavigate} from "react-router-dom"
import axios from "axios";

const UserContext = createContext();

export function UserProvider({ children }) 
{   
  const url = "http://localhost:5050/api/user";

  const [user, setUser] =  useState(() => 
      {
          const savedUser = localStorage.getItem("user");
          // Bulletproof check to ensure literal "undefined" strings never cause a crash
          if (!savedUser || savedUser === "undefined") return null;
          try {
              return JSON.parse(savedUser);
          } catch (e) {
              return null;
          }
      });

  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token") && localStorage.getItem("token") !== "undefined");

  const [ error, setError ] = useState('');

  // User Registration
  const registration = async (data) => 
  {
    setError('');
    try 
    {
      const response = await axios.post(`${url}/register`, data);

      const data_fetched = response.data;
      
      // Fallback check: Read from data_fetched.data OR data_fetched.user OR the root payload
      const user_detail = data_fetched.data || data_fetched.user || data_fetched;

      const user_token = data_fetched.token;

      setUser(user_detail);
      setToken(user_token);
      setIsLoggedIn(true);

      localStorage.setItem("token", user_token );
      localStorage.setItem("user", JSON.stringify(user_detail));

      return true; // Return true on success to satisfy routing redirections
    } 
    catch (err) 
    {
      let errMsg = "Registration failed.";
      if (!err.response) {
        errMsg = "Unable to connect to the server. Please make sure your backend is running on port 5050.";
      } else if (err.response.status >= 500) {
        errMsg = "Internal server error. Please try again later.";
      } else if (err.response.status === 404) {
        errMsg = "API endpoint not found. Please contact the administrator.";
      } else {
        errMsg = err.response.data?.message || "Email already exists or invalid registration details.";
      }
      setError(errMsg);
      console.error("Registration failed:", err.response?.data || err.message);
      return false;
    }
  };

  // User Login
  const login = async (data) => 
  {
    setError('');
    try 
    {
      const response = await axios.post(`${url}/login`, data); 

      const data_fetched = response.data;
      
      // Fallback check: Read from data_fetched.data OR data_fetched.user OR the root payload
      const user_detail = data_fetched.data || data_fetched.user || data_fetched;

      const user_token = data_fetched.token;

      setUser(user_detail);
      setToken(user_token);
      setIsLoggedIn(true);

      localStorage.setItem("token", user_token );
      localStorage.setItem("user", JSON.stringify( user_detail ) );

      return true; // Return true on success to satisfy routing redirections
    } 
    catch (err) 
    {
      let errMsg = "Login failed.";
      if (!err.response) {
        errMsg = "Unable to connect to the server. Please make sure your backend is running on port 5050.";
      } else if (err.response.status >= 500) {
        errMsg = "Internal server error. Please try again later.";
      } else if (err.response.status === 404) {
        errMsg = "API endpoint not found. Please contact the administrator.";
      } else {
        errMsg = err.response.data?.message || "Invalid credentials. Please try again.";
      }
      setError(errMsg);
      console.error("Login failed:", err.response?.data || err.message);
      return false;
    }
  };

  // Logout
  const logout = () => 
  {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("transcribe");
    
    setUser(null);
    setToken(null);
    setIsLoggedIn(false);
    setError('');
  };

  return (
    <UserContext.Provider
      value={{
        registration,
        login,
        logout,
        user,
        token,
        isLoggedIn,
        error,
        setError
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);