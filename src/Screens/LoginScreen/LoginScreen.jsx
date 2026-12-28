import { useEffect } from "react"
import { Link, useNavigate } from "react-router"
import { login } from "../../services/authService.js"
import useForm from "../../hooks/useForm.jsx"
import useRequest from "../../hooks/useRequest.jsx"
import { useAuth } from "../../hooks/useAuth.js"
import PasswordInput from "../../components/PasswordInput.jsx"
import "./LoginScreen.css"

export default function LoginScreen() {
  const navigate = useNavigate()
  const { iniciarSesion } = useAuth()

  const { formState, onChangeInput } = useForm({
    email: "",
    password: ""
  })

  const { loading, response, error, sendRequest } = useRequest()

  const isSuccess = Boolean(response && response.ok)
  const isBusy = loading || isSuccess

  useEffect(() => {
    if (!isSuccess) return

    iniciarSesion(response.data.access_token)

    const timer = setTimeout(() => {
      navigate("/home")
    }, 2000)

    return () => clearTimeout(timer)
  }, [isSuccess, response, iniciarSesion, navigate])

  function handleSubmit(event) {
    event.preventDefault()
    if (isBusy) return

    sendRequest(() => {
      return login(formState.email, formState.password)
    })
  }

  return (
    <main className="login-screen">
      <div className="login-card">
        <div className="login-brand">
          <svg
            className="login-logo"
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
          <span className="login-wordmark">Slack</span>
        </div>

        <header className="login-header">
          <h1 className="login-title">Inicia sesión en Slack</h1>
          <p className="login-subtitle">
            Te damos la bienvenida de nuevo. Ingresá tus datos para continuar.
          </p>
        </header>

        <form className="login-form" onSubmit={handleSubmit} aria-busy={loading}>
          <div className="login-field">
            <label className="login-label" htmlFor="email">
              ¿Cuál es tu correo electrónico?
            </label>
            <input
              className="login-input"
              type="email"
              id="email"
              name="email"
              placeholder="nombre@empresa.com"
              autoComplete="email"
              required
              disabled={isBusy}
              value={formState.email}
              onChange={onChangeInput}
            />
          </div>

          <div className="login-field">
            <label className="login-label" htmlFor="password">
              ¿Cuál es tu contraseña?
            </label>
            <PasswordInput
              className="login-input"
              id="password"
              name="password"
              placeholder="Tu contraseña"
              autoComplete="current-password"
              required
              disabled={isBusy}
              value={formState.password}
              onChange={onChangeInput}
            />
          </div>

          <p className="login-forgot">
            <Link className="login-link" to="/forgot-password">
              ¿Olvidaste tu contraseña?
            </Link>
          </p>

          {isSuccess && !loading && (
            <p
              className="login-alert login-alert--success"
              role="status"
              aria-live="polite"
            >
              ¡Genial! Iniciaste sesión correctamente. Redirigiendo al inicio…
            </p>
          )}

          {error && !loading && (
            <p
              className="login-alert login-alert--error"
              role="alert"
              aria-live="assertive"
            >
              Error: {error}
            </p>
          )}

          <button className="login-button" type="submit" disabled={isBusy}>
            {loading ? "Ingresando…" : "Iniciar sesión"}
          </button>
        </form>

        <p className="login-footer">
          ¿Aún no tienes una cuenta?{" "}
          <Link className="login-link" to="/register">
            Crear una cuenta
          </Link>
        </p>

        <p className="login-resend">
          ¿Aún no pudiste validar tu correo electrónico?{" "}
          <Link className="login-link" to="/resend-verification-email">
            Reenviar correo de verificación
          </Link>
        </p>
      </div>
    </main>
  )
}
