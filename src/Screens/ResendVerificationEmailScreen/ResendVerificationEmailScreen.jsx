import { Link } from "react-router"
import useForm from "../../hooks/useForm.jsx"
import useRequest from "../../hooks/useRequest.jsx"
import { resendVerificationEmail } from "../../services/authService.js"
import "./ResendVerificationEmailScreen.css"

export default function ResendVerificationEmailScreen() {
  const { formState, onChangeInput } = useForm({
    email: ""
  })

  const { loading, response, error, sendRequest, reset } = useRequest()

  function handleEmailChange(event) {
    onChangeInput(event)
    reset()
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (loading) return

    sendRequest(() => {
      return resendVerificationEmail(formState.email)
    })
  }

  return (
    <main className="resend-screen">
      <div className="resend-card">
        <div className="resend-brand">
          <svg
            className="resend-logo"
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
          <span className="resend-wordmark">Slack</span>
        </div>

        <header className="resend-header">
          <h1 className="resend-title">Reenvía tu correo de verificación</h1>
          <p className="resend-subtitle">
            Te enviaremos las instrucciones para validar tu cuenta.
          </p>
        </header>

        <form
          className="resend-form"
          onSubmit={handleSubmit}
          aria-busy={loading}
        >
          <div className="resend-field">
            <label className="resend-label" htmlFor="email">
              ¿Cuál es tu correo electrónico?
            </label>
            <input
              className="resend-input"
              type="email"
              id="email"
              name="email"
              placeholder="nombre@empresa.com"
              autoComplete="email"
              required
              value={formState.email}
              onChange={handleEmailChange}
              disabled={loading}
            />
          </div>

          {response && !loading && (
            <p
              className="resend-alert resend-alert--success"
              role="status"
              aria-live="polite"
            >
              {response.message || "Te enviaremos un correo electrónico con los pasos para verificar tu cuenta."}
            </p>
          )}

          {error && !loading && (
            <p
              className="resend-alert resend-alert--error"
              role="alert"
              aria-live="assertive"
            >
              Error: {error}
            </p>
          )}

          <button className="resend-button" type="submit" disabled={loading}>
            {loading ? "Enviando…" : "Reenviar correo de verificación"}
          </button>
        </form>

        <p className="resend-footer">
          ¿Ya validaste tu correo?{" "}
          <Link className="resend-link" to="/login">
            Inicia sesión
          </Link>
        </p>

        <p className="resend-footer resend-footer--register">
          ¿Aún no tienes una cuenta?{" "}
          <Link className="resend-link" to="/register">
            Crear una cuenta
          </Link>
        </p>
      </div>
    </main>
  )
}
