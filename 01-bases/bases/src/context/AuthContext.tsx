import { createContext, useContext, type PropsWithChildren } from "react";

interface AuthState {
    saludo: string;
    toke: string;
}
export const AuthContext = createContext({} as AuthState)

export const useAuthContect = () => useContext(AuthContext);

export const AuthProvider = ({ children }: PropsWithChildren) => {
    return (
        <AuthContext.Provider value={{
            saludo: 'Hola mundo',
            toke: 'asasas'
        }}>
            {children}
        </AuthContext.Provider>
    )
}