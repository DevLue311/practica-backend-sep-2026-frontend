import ENVIRONMENT from "../config/environment"

const URL_BACKEND = ENVIRONMENT.URL_BACKEND

export async function listarWorkspaces(access_token) {
    const response = await fetch(
        URL_BACKEND + "/api/workspaces",
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${access_token}`
            }
        }
    )
    const data = await response.json()
    return data
}

export async function crearWorkspace(access_token, title, description) {
    const response = await fetch(
        URL_BACKEND + "/api/workspaces",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${access_token}`
            },
            body: JSON.stringify({
                title: title,
                description: description
            })
        }
    )
    const data = await response.json()
    return data
}
