import React, { createContext, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    // LOGIN FUNCTION
    const login = async (email, password) => {

        const response = await axiosInstance.post(
            "/api/auth/login",
            {
                email,
                password
            }
        );

        const receivedToken = response.data.token;

        localStorage.setItem("token", receivedToken);

        setToken(receivedToken);

        return response.data;
    };


    // REGISTER FUNCTION
    const register = async (name, email, password) => {

        const response = await axiosInstance.post(
            "/api/auth/register",
            {
                name,
                email,
                password
            }
        );

        return response.data;
    };


    // LOGOUT FUNCTION
    const logout = () => {

        localStorage.removeItem("token");

        setToken(null);
    };


    return (
        <AuthContext.Provider
            value={{
                token,
                isAuthenticated: Boolean(token),
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;