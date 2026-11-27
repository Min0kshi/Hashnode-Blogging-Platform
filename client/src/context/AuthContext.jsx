import { createContext, useState, useEffect } from "react";
import API from "../api/axios";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [loading, setLoading] = useState(true);

    // Check existing login when website loads
    useEffect(() => {

        const checkAuth = async () => {

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await API.get("/api/auth/me");

                setUser(response.data.user || response.data);

            } catch (error) {

                console.error("Authentication failed:", error.message);

                localStorage.removeItem("token");
                setToken(null);
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        checkAuth();

    }, [token]);

    // Login function
    const login = async (email, password) => {

        const response = await API.post("/api/auth/login", {
            email,
            password
        });

        const { token, user } = response.data;

        localStorage.setItem("token", token);

        setToken(token);
        setUser(user);

        return response.data;
    };

    // Logout function
    const logout = () => {

        localStorage.removeItem("token");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAuthenticated: Boolean(token && user)
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};