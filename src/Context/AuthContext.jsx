import { useCallback, useEffect, useMemo, useState } from "react"
import { decodificarToken } from "../utils/jwt.utils.js"
import AuthContext from "./auth.context.js"

const ACCESS_TOKEN_NAME = "access_token"

function obtenerUsuarioDesdeToken(token) {
    const payload = decodificarToken(token)

    if (!payload) return null

    // Si el token tiene expiración y ya venció, la sesión no es válida
    if (payload.exp && payload.exp * 1000 < Date.now()) return null

    return {
        id: payload.id,
        nombre: payload.nombre,
        email: payload.email,
        created_at: payload.created_at
    }
}

export function AuthContextProvider({ children }) {
    const [access_token, setAccessToken] = useState(
        () => localStorage.getItem(ACCESS_TOKEN_NAME)
    )

    const [user, setUser] = useState(() => {
        const token = localStorage.getItem(ACCESS_TOKEN_NAME)
        return token ? obtenerUsuarioDesdeToken(token) : null
    })

    useEffect(() => {
        if (access_token && user) {
            localStorage.setItem(ACCESS_TOKEN_NAME, access_token)
        } else {
            localStorage.removeItem(ACCESS_TOKEN_NAME)
        }
    }, [access_token, user])

    const iniciarSesion = useCallback((token) => {
        const usuario = obtenerUsuarioDesdeToken(token)

        if (!usuario) return false

        setAccessToken(token)
        setUser(usuario)

        return true
    }, [])

    const cerrarSesion = useCallback(() => {
        setAccessToken(null)
        setUser(null)
    }, [])

    const value = useMemo(() => ({
        access_token,
        user,
        isAuthenticated: Boolean(access_token && user),
        iniciarSesion,
        cerrarSesion
    }), [access_token, user, iniciarSesion, cerrarSesion])

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}