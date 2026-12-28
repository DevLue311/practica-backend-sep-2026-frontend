import { Link } from "react-router"
import useForm from "../../hooks/useForm.jsx"
import { register, resendVerificationEmail } from "../../services/authService.js"
import useRequest from "../../hooks/useRequest.jsx"
import PasswordInput from "../../components/PasswordInput.jsx"
import "./RegisterScreen.css"

export default function RegisterScreen() {
  const { formState, onChangeInput } = useForm({
    name: "",
    email: "",
    password: ""
  })
  const { loading, response, error, sendRequest, reset } = useRequest()
  const {
    loading: resendLoading,
    response: resendResponse,
    error: resendError,
    sendRequest: sendResendRequest,
    reset: resetResend
  } = useRequest()

  const isSuccess = Boolean(response && response.ok)
  const isBusy = loading

  function handleInputChange(event) {
    onChangeInput(event)
    reset()
    resetResend()
  }

  function handleSubmitRegister(event) {
    event.preventDefault()
    if (isBusy) return

    sendRequest(() => {
      return register(formState.name, formState.email, formState.password)
    })
  }

  function handleResendVerification() {
    if (resendLoading) return

    sendResendRequest(() => {
      return resendVerificationEmail(formState.email)
    })
  }

  return (
    <main className="register-screen">
      <div className="register-card">
        <div className="register-brand">
          <svg
            className="register-logo"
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
          <span className="register-wordmark">Slack</span>
        </div>

        <header className="register-header">
          <h1 className="register-title">Crea tu cuenta en Slack</h1>
          <p className="register-subtitle">
            Te damos la bienvenida. Completá tus datos para empezar.
          </p>
        </header>

        <form
          className="register-form"
          onSubmit={handleSubmitRegister}
          aria-busy={loading}
        >
          <div className="register-field">
            <label className="register-label" htmlFor="name">
              ¿Cuál es tu nombre?
            </label>
            <p className="register-hint" id="name-hint">
              Así te van a ver tus compañeros de trabajo.
            </p>
            <input
              className="register-input"
              type="text"
              id="name"
              name="name"
              placeholder="Tu nombre"
              autoComplete="name"
              required
              disabled={isBusy}
              aria-describedby="name-hint"
              value={formState.name}
              onChange={handleInputChange}
            />
          </div>

          <div className="register-field">
            <label className="register-label" htmlFor="email">
              ¿Cuál es tu correo electrónico?
            </label>
            <input
              className="register-input"
              type="email"
              id="email"
              name="email"
              placeholder="nombre@empresa.com"
              autoComplete="email"
              required
              disabled={isBusy}
              value={formState.email}
              onChange={handleInputChange}
            />
          </div>

          <div className="register-field">
            <label className="register-label" htmlFor="password">
              ¿Cuál es tu contraseña?
            </label>
            <p className="register-hint" id="password-hint">
              Usá al menos 8 caracteres.
            </p>
            <PasswordInput
              className="register-input"
              id="password"
              name="password"
              autoComplete="new-password"
              minLength={8}
              required
              disabled={isBusy}
              ariaDescribedBy="password-hint"
              value={formState.password}
              onChange={handleInputChange}
            />
          </div>

          {isSuccess && !loading && (
            <p
              className="register-alert register-alert--success"
              role="status"
              aria-live="polite"
            >
              ¡Genial! Tu cuenta se creó correctamente. Revisá tu correo para verificar la cuenta.
            </p>
          )}

          {error && !loading && (
            <p
              className="register-alert register-alert--error"
              role="alert"
              aria-live="assertive"
            >
              Error: {error}
            </p>
          )}

          <button className="register-button" type="submit" disabled={isBusy}>
            {loading ? "Cargando…" : "Continuar"}
          </button>

          {isSuccess && !loading && (
            <button
              className="register-button register-button--secondary"
              type="button"
              disabled={resendLoading}
              onClick={handleResendVerification}
            >
              {resendLoading ? "Enviando…" : "Reenviar correo de verificación"}
            </button>
          )}

          {resendResponse && !resendLoading && (
            <p
              className="register-alert register-alert--success"
              role="status"
              aria-live="polite"
            >
              {resendResponse.message}
            </p>
          )}

          {resendError && !resendLoading && (
            <p
              className="register-alert register-alert--error"
              role="alert"
              aria-live="assertive"
            >
              Error: {resendError}
            </p>
          )}
        </form>

        <p className="register-footer">
          ¿Ya tienes una cuenta?{" "}
          <Link className="register-link" to="/login">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  )
}
