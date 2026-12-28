export function decodificarToken(token) {
    try {
        const payload = token.split(".")[1]
        if (!payload) return null

        const base64 = payload.replace(/-/g, "+").replace(/_/g, "/")
        const base64ConPadding = base64.padEnd(
            base64.length + ((4 - (base64.length % 4)) % 4),
            "="
        )

        // atob devuelve bytes, por eso se decodifica a UTF-8 para nombres con acentos
        const json = decodeURIComponent(
            atob(base64ConPadding)
                .split("")
                .map((caracter) => "%" + caracter.charCodeAt(0).toString(16).padStart(2, "0"))
                .join("")
        )

        return JSON.parse(json)
    } catch {
        return null
    }
}

export default decodificarToken
