import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { useAuth } from "../../hooks/useAuth"
import { listarWorkspaces } from "../../services/workspaceService.js"
import "./WorkspaceScreen.css"

export default function WorkspaceScreen() {
  const { workspace_id: workspaceId } = useParams()
  const { access_token } = useAuth()

  const [loading, setLoading] = useState(true)
  const [workspace, setWorkspace] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true

    async function cargarWorkspace() {
      setLoading(true)
      setError(null)

      try {
        const data = await listarWorkspaces(access_token)

        if (!activo) return

        if (!data.ok) {
          throw new Error(data.message || "No pudimos cargar el espacio de trabajo")
        }

        const encontrado = (data.data?.workspaces || []).find(
          (item) => String(item.id) === String(workspaceId)
        )

        if (!encontrado) {
          throw new Error("No encontramos ese espacio de trabajo")
        }

        setWorkspace(encontrado)
      } catch (err) {
        if (!activo) return
        setError(err.message || "No se pudo conectar con el servidor")
      } finally {
        if (activo) setLoading(false)
      }
    }

    cargarWorkspace()

    return () => {
      activo = false
    }
  }, [access_token, workspaceId])

  return (
    <main className="workspace-screen">
      <div className="workspace-screen-card">
        <Link className="workspace-screen-back" to="/home">
          ← Volver a los espacios de trabajo
        </Link>

        {loading && (
          <div className="workspace-screen-status" role="status" aria-live="polite">
            <span className="workspace-screen-spinner" aria-hidden="true"></span>
            <span>Cargando el espacio de trabajo…</span>
          </div>
        )}

        {!loading && error && (
          <div className="workspace-screen-status workspace-screen-status--error" role="alert">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && workspace && (
          <>
            <header className="workspace-screen-header">
              <h1 className="workspace-screen-title">{workspace.title}</h1>
              {workspace.description && (
                <p className="workspace-screen-description">{workspace.description}</p>
              )}
            </header>

            <dl className="workspace-screen-info">
              <div className="workspace-screen-info-item">
                <dt>Miembros</dt>
                <dd>
                  {workspace.miembros_count === 1
                    ? "1 miembro"
                    : `${workspace.miembros_count || 0} miembros`}
                </dd>
              </div>
              {workspace.rol && (
                <div className="workspace-screen-info-item">
                  <dt>Tu rol</dt>
                  <dd>{workspace.rol}</dd>
                </div>
              )}
            </dl>
          </>
        )}
      </div>
    </main>
  )
}
