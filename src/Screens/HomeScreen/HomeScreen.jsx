import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { useAuth } from "../../hooks/useAuth"
import { listarWorkspaces } from "../../services/workspaceService.js"
import "./HomeScreen.css"

function SlackLogo() {
  return (
    <svg
      className="slack-home-logo"
      viewBox="0 0 122.8 122.8"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zM32.3 77.6c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z"
        fill="#E01E5A"
      />
      <path
        d="M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zM45.2 32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z"
        fill="#36C5F0"
      />
      <path
        d="M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zM90.5 45.2c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z"
        fill="#2EB67D"
      />
      <path
        d="M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zM77.6 90.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z"
        fill="#ECB22E"
      />
    </svg>
  )
}

function WorkspaceTile({ size = "md", rotated = false }) {
  const classes = [
    "workspace-tile",
    size === "sm" ? "workspace-tile--sm" : "",
    rotated ? "workspace-tile--rotated" : ""
  ].filter(Boolean).join(" ")

  return (
    <span className={classes} aria-hidden="true">
      <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <rect x="0" y="0" width="20" height="20" fill="#2AB8EE" />
        <rect x="20" y="0" width="20" height="20" fill="#26A481" />
        <rect x="0" y="20" width="20" height="20" fill="#F1355B" />
        <rect x="20" y="20" width="20" height="20" fill="#F3B030" />
        <circle cx="20" cy="20" r="3.6" fill="#FFFFFF" />
      </svg>
    </span>
  )
}

function GridIcon() {
  return (
    <svg
      className="workspace-section-icon"
      viewBox="0 0 11 11"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="5" height="5" rx="0.9" fill="currentColor" />
      <rect x="6" y="0" width="5" height="5" rx="0.9" fill="currentColor" />
      <rect x="0" y="6" width="5" height="5" rx="0.9" fill="currentColor" />
      <rect x="6" y="6" width="5" height="5" rx="0.9" fill="currentColor" />
    </svg>
  )
}

function MemberIcon() {
  return (
    <svg
      className="workspace-member-icon"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="16" height="16" rx="3.4" fill="#E01E5A" />
      <circle cx="8" cy="5.4" r="2.1" fill="#FFFFFF" />
      <path
        d="M3.9 12.5c.4-2 2.1-3.2 4.1-3.2s3.7 1.2 4.1 3.2c.1.6-.3 1-.9 1H4.8c-.6 0-1-.4-.9-1z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function LaunchIcon() {
  return (
    <svg
      className="workspace-launch-icon"
      width="12"
      height="11"
      viewBox="0 0 17 15"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M1 7.5H15.5M9.5 1L16 7.5L9.5 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PaperPlaneIcon() {
  return (
    <svg
      className="invite-card-plane"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="invite-plane-gradient" x1="5" y1="19" x2="20" y2="4" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8A52D9" />
          <stop offset="1" stopColor="#B58CEB" />
        </linearGradient>
      </defs>
      <path
        d="M21.7 2.3 2.4 10.4l7 2.9 2.9 7 9.4-18z"
        fill="url(#invite-plane-gradient)"
      />
      <path
        d="M21.7 2.3 9.4 13.3"
        fill="none"
        stroke="#F5EAFD"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  )
}

export default function HomeScreen() {
  const navigate = useNavigate()
  const { user, access_token, cerrarSesion } = useAuth()

  const [loading, setLoading] = useState(true)
  const [workspaces, setWorkspaces] = useState([])
  const [error, setError] = useState(null)
  const [reintento, setReintento] = useState(0)

  const nombreUsuario = user?.nombre || "Tu cuenta"

  useEffect(() => {
    let activo = true

    async function cargarWorkspaces() {
      setLoading(true)
      setError(null)

      try {
        const data = await listarWorkspaces(access_token)

        if (!activo) return

        if (!data.ok) {
          throw new Error(data.message || "No pudimos cargar tus espacios de trabajo")
        }

        setWorkspaces(data.data?.workspaces || [])
      } catch (err) {
        if (!activo) return
        setError(err.message || "No se pudo conectar con el servidor")
      } finally {
        if (activo) setLoading(false)
      }
    }

    cargarWorkspaces()

    return () => {
      activo = false
    }
  }, [access_token, reintento])

  function handleLogout() {
    cerrarSesion()
    navigate("/login")
  }

  function abrirCrearWorkspace() {
    navigate("/create-workspace")
  }

  function abrirWorkspace(workspaceId) {
    navigate(`/workspace/${workspaceId}`)
  }

  return (
    <div className="slack-home">
      <div className="slack-home-top">
        <header className="slack-home-nav">
          <div className="slack-home-nav-inner">
            <div className="slack-home-brand">
              <SlackLogo />
              <span className="slack-home-wordmark">Slack</span>
            </div>

            <div className="slack-home-account">
              <span className="slack-home-user">{nombreUsuario}</span>
              <button
                type="button"
                className="slack-home-logout"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </header>

        <section className="slack-home-hero">
          <div className="slack-home-hero-inner">
            <h1 className="slack-home-title">
              <span>¡Hola de nuevo!</span>
              <span className="slack-home-wave" role="img" aria-label="Saludo">
                👋
              </span>
            </h1>
            <p className="slack-home-subtitle">
              Elige un espacio de trabajo para comenzar.
            </p>
          </div>
        </section>

        <main className="slack-home-main">
          <div className="slack-home-grid">
            <section
              className="workspaces-column"
              aria-label="Mis espacios de trabajo"
            >
              <div className="workspace-section-label">
                <GridIcon />
                <span>Mis espacios de trabajo</span>
              </div>

              <div className="workspaces-list">
                <div className="workspaces-tabs">
                  <button
                    type="button"
                    id="workspaces-tab-workspaces"
                    className="workspaces-tab active"
                    aria-current="page"
                  >
                    Espacios de trabajo
                  </button>
                </div>

                <div className="workspaces-list-content">
                  {loading && (
                    <div className="slack-home-status" role="status" aria-live="polite">
                      <span className="slack-home-spinner" aria-hidden="true"></span>
                      <span>Cargando tus espacios de trabajo…</span>
                    </div>
                  )}

                  {!loading && error && (
                    <div className="slack-home-status slack-home-status--error" role="alert">
                      <p>{error}</p>
                      <button
                        type="button"
                        className="slack-home-retry"
                        onClick={() => setReintento((prev) => prev + 1)}
                      >
                        Reintentar
                      </button>
                    </div>
                  )}

                  {!loading && !error && workspaces.length === 0 && (
                    <div className="slack-home-empty">
                      <p>Todavía no formás parte de ningún espacio de trabajo.</p>
                    </div>
                  )}

                  {!loading && !error && workspaces.length > 0 && (
                    <>
                      <span className="ready-to-launch">Listo para iniciar</span>

                      <ul className="workspaces-items">
                        {workspaces.map((workspace) => (
                          <li key={workspace.id}>
                            <button
                              type="button"
                              className="workspace-list-item"
                              title={`Abrir ${workspace.title}`}
                              onClick={() => abrirWorkspace(workspace.id)}
                            >
                              <span className="workspace-list-content">
                                <WorkspaceTile />

                                <span className="workspace-details">
                                  <span className="workspace-name">
                                    {workspace.title}
                                  </span>

                                  <span className="workspace-members">
                                    <MemberIcon />
                                    <span className="workspace-members-count">
                                      {workspace.miembros_count === 1
                                        ? "1 miembro"
                                        : `${workspace.miembros_count || 0} miembros`}
                                    </span>
                                  </span>
                                </span>

                                <span className="workspace-list-item-button" aria-hidden="true">
                                  <span className="workspace-list-item-button-text">Iniciar</span>
                                  <LaunchIcon />
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>

                <div className="workspaces-footer">
                  <button
                    type="button"
                    className="workspaces-footer-tab create-new-workspace-cta"
                    onClick={abrirCrearWorkspace}
                  >
                    Crear un nuevo espacio de trabajo
                  </button>

                  <p className="workspaces-footer-help">
                    ¿No encuentras tu espacio de trabajo?{" "}
                    <button
                      type="button"
                      className="workspaces-footer-link"
                      onClick={handleLogout}
                    >
                      Prueba con otro correo electrónico
                    </button>
                  </p>
                </div>
              </div>
            </section>

            <aside className="invite-column" aria-label="Invitaciones">
              <div className="workspace-section-label">
                <WorkspaceTile size="sm" rotated />
                <span>{nombreUsuario}</span>
              </div>

              <section className="invite-card" aria-label="Invitar socios externos">
                <div className="invite-card-text">
                  <h2 className="invite-card-title">Invitar socios externos.</h2>
                  <p className="invite-card-description">
                    Agiliza el trabajo con equipos externos.
                  </p>
                  <button type="button" className="invite-card-button">
                    Invitar socios
                  </button>
                </div>

                <span className="invite-card-badge" aria-hidden="true">
                  <PaperPlaneIcon />
                </span>
              </section>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}
