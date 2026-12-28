import { Link } from "react-router"
import useForm from "../../hooks/useForm.jsx"
import useRequest from "../../hooks/useRequest.jsx"
import { forgotPassword } from "../../services/authService.js"
import "./ForgotPasswordScreen.css"

export default function ForgotPasswordScreen() {
  const { formState, onChangeInput } = useForm({
    email: ""
  })

  const { loading, response, error, sendRequest, reset } = useRequest()

  const isSuccess = Boolean(response && response.ok)

  function handleEmailChange(event) {
    onChangeInput(event)
    reset()
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (loading) return

    sendRequest(() => {
      return forgotPassword(formState.email)
    })
  }

  return (
    <main className="forgot-password-screen">
      <div className="forgot-password-card">
        <div className="forgot-password-brand">
          <svg
            className="forgot-password-logo"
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
          <span className="forgot-password-wordmark">Slack</span>
        </div>

        <header className="forgot-password-header">
          <h1 className="forgot-password-title">¿Olvidaste tu contraseña?</h1>
          <p className="forgot-password-subtitle">
            Ingresá tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña.
          </p>
        </header>

        <form
          className="forgot-password-form"
          onSubmit={handleSubmit}
          aria-busy={loading}
        >
          <div className="forgot-password-field">
            <label className="forgot-password-label" htmlFor="email">
              ¿Cuál es tu correo electrónico?
            </label>
            <input
              className="forgot-password-input"
              type="email"
              id="email"
              name="email"
              placeholder="nombre@empresa.com"
              autoComplete="email"
              required
              value={formState.email}
              onChange={handleEmailChange}
              disabled={loading || isSuccess}
            />
          </div>

          {isSuccess && !loading && (
            <p
              className="forgot-password-alert forgot-password-alert--success"
              role="status"
              aria-live="polite"
            >
              {response.message || "Si existe una cuenta con ese correo, te enviaremos instrucciones para restablecer tu contraseña."}
            </p>
          )}

          {error && !loading && (
            <p
              className="forgot-password-alert forgot-password-alert--error"
              role="alert"
              aria-live="assertive"
            >
              Error: {error}
            </p>
          )}

          <button
            className="forgot-password-button"
            type="submit"
            disabled={loading || isSuccess}
          >
            {loading ? "Enviando…" : "Enviar instrucciones de recuperación"}
          </button>
        </form>

        <p className="forgot-password-footer">
          ¿Recordaste tu contraseña?{" "}
          <Link className="forgot-password-link" to="/login">
            Inicia sesión
          </Link>
        </p>

        <p className="forgot-password-footer forgot-password-footer--register">
          ¿Aún no tienes una cuenta?{" "}
          <Link className="forgot-password-link" to="/register">
            Crear una cuenta
          </Link>
        </p>
      </div>
    </main>
  )
}
