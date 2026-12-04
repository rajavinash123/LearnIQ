import React, { createContext, useEffect, useState } from "react";

import {
    login,
    logout,
    register,
    getMe
} from "../services/auth.api";

export const AuthContext = createContext();
export default AuthContext;

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

    const handlerRegister = async (data) => {
        const response = await register(data);

        setUser(response.user);

        return response;
    };

    const handlerLogin = async (data) => {
        const response = await login(data);

        setUser(response.user);

        return response;
    };

    const handlerLogout = async () => {
        const response = await logout();

        setUser(null);

        return response;
    };

    const handlerGetMe = async () => {
        const response = await getMe();

        setUser(response.user);

        return response;
    };

    // Session restoration updates auth state after the cookie check completes.
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        handlerGetMe().catch(() => setUser(null)).finally(() => setAuthLoading(false));
    }, []);

    return React.createElement(
        AuthContext.Provider,
        {
            value: {
                user,
                authLoading,
                setUser,
                handlerGetMe,
                handlerLogout,
                handlerLogin,
                handlerRegister
            }
        },
        children
    );
};