import { useContext } from "react"
import AuthContext from "../Context/auth.context.js"

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth debe usarse dentro de un AuthContextProvider")
    }

    return context
}

export default useAuth
