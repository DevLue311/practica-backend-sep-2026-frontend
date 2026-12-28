import { useEffect } from "react"
import { Link, useNavigate } from "react-router"
import { useAuth } from "../../hooks/useAuth"
import useForm from "../../hooks/useForm.jsx"
import useRequest from "../../hooks/useRequest.jsx"
import { crearWorkspace } from "../../services/workspaceService.js"
import "./CreateWorkspaceScreen.css"

function SlackLogo() {
  return (
    <svg
      className="create-workspace-logo"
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

export default function CreateWorkspaceScreen() {
  const navigate = useNavigate()
  const { access_token } = useAuth()

  const { formState, onChangeInput } = useForm({
    title: "",
    description: ""
  })

  const { loading, response, error, sendRequest, reset } = useRequest()

  const isSuccess = Boolean(response && response.ok)
  const isBusy = loading || isSuccess

  useEffect(() => {
    if (!isSuccess) return

    const workspaceId =
      response.data?.workspace?._id || response.data?.workspace?.id

    navigate(workspaceId ? `/workspace/${workspaceId}` : "/home", {
      replace: true
    })
  }, [isSuccess, response, navigate])

  function handleChange(event) {
    onChangeInput(event)
    if (error) reset()
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (isBusy) return

    sendRequest(() => {
      return crearWorkspace(
        access_token,
        formState.title.trim(),
        formState.description.trim()
      )
    })
  }

  return (
    <div className="create-workspace">
      <div className="create-workspace-top">
        <header className="create-workspace-nav">
          <div className="create-workspace-nav-inner">
            <SlackLogo />
            <span className="create-workspace-wordmark">slack</span>
          </div>
        </header>

        <section className="create-workspace-hero">
          <div className="create-workspace-hero-inner">
            <h1 className="create-workspace-title">Crea un nuevo espacio de trabajo</h1>
            <p className="create-workspace-subtitle">
              Completá los datos para empezar a organizar a tu equipo.
            </p>
          </div>
        </section>
      </div>

      <main className="create-workspace-main">
        <section className="create-workspace-card" aria-label="Crear espacio de trabajo">
          <div className="create-workspace-tabs">
            <span className="create-workspace-tab">Crear espacio de trabajo</span>
          </div>

          <form
            className="create-workspace-form"
            onSubmit={handleSubmit}
            aria-busy={loading}
          >
            <div className="create-workspace-field">
              <label className="create-workspace-label" htmlFor="workspace-title">
                Nombre del espacio de trabajo
              </label>
              <input
                className="create-workspace-input"
                type="text"
                id="workspace-title"
                name="title"
                placeholder="Mi equipo"
                autoComplete="off"
                required
                disabled={isBusy}
                value={formState.title}
                onChange={handleChange}
              />
            </div>

            <div className="create-workspace-field">
              <label className="create-workspace-label" htmlFor="workspace-description">
                Descripción
              </label>
              <textarea
                className="create-workspace-input create-workspace-textarea"
                id="workspace-description"
                name="description"
                placeholder="¿De qué se trata este espacio de trabajo?"
                rows={3}
                required
                disabled={isBusy}
                value={formState.description}
                onChange={handleChange}
              />
            </div>

            {error && !loading && (
              <p
                className="create-workspace-alert create-workspace-alert--error"
                role="alert"
                aria-live="assertive"
              >
                Error: {error}
              </p>
            )}

            <div className="create-workspace-actions">
              <button
                type="button"
                className="create-workspace-button create-workspace-button--secondary"
                onClick={() => navigate("/home")}
                disabled={isBusy}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="create-workspace-button create-workspace-button--primary"
                disabled={isBusy}
              >
                {loading ? "Creando…" : "Crear espacio de trabajo"}
              </button>
            </div>
          </form>

          <div className="create-workspace-footer">
            <Link className="create-workspace-footer-link" to="/home">
              Volver a mis espacios de trabajo
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
