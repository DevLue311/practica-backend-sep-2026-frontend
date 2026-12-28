import { useEffect } from "react"
import { Link, useNavigate, useParams } from "react-router"
import useForm from "../../hooks/useForm.jsx"
import useRequest from "../../hooks/useRequest.jsx"
import { resetPassword } from "../../services/authService.js"
import PasswordInput from "../../components/PasswordInput.jsx"
import "./ResetPasswordScreen.css"

export default function ResetPasswordScreen() {
  const navigate = useNavigate()
  const { "reset-token": resetToken } = useParams()

  const { formState, onChangeInput } = useForm({
    password: ""
  })

  const { loading, response, error, sendRequest, reset } = useRequest()

  const isSuccess = Boolean(response && response.ok)
  const isBusy = loading || isSuccess
  const redirectDelay = response?.data?.redirect_in_ms ?? 3000

  useEffect(() => {
    if (!isSuccess) return

    const timer = setTimeout(() => {
      navigate("/login")
    }, redirectDelay)

    return () => clearTimeout(timer)
  }, [isSuccess, redirectDelay, navigate])

  function handlePasswordChange(event) {
    onChangeInput(event)
    reset()
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (isBusy) return

    sendRequest(() => {
      return resetPassword(resetToken, formState.password)
    })
  }

  return (
    <main className="reset-password-screen">
      <div className="reset-password-card">
        <div className="reset-password-brand">
          <svg
            className="reset-password-logo"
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
          <span className="reset-password-wordmark">Slack</span>
        </div>

        <header className="reset-password-header">
          <h1 className="reset-password-title">Restablecé tu contraseña</h1>
          <p className="reset-password-subtitle">
            Ingresá una nueva contraseña para acceder a tu cuenta.
          </p>
        </header>

        <form
          className="reset-password-form"
          onSubmit={handleSubmit}
          aria-busy={loading}
        >
          <div className="reset-password-field">
            <label className="reset-password-label" htmlFor="password">
              Nueva contraseña
            </label>
            <p className="reset-password-hint" id="password-hint">
              Usá al menos 8 caracteres.
            </p>
            <PasswordInput
              className="reset-password-input"
              id="password"
              name="password"
              placeholder="Tu nueva contraseña"
              autoComplete="new-password"
              minLength={8}
              required
              disabled={isBusy}
              ariaDescribedBy="password-hint"
              value={formState.password}
              onChange={handlePasswordChange}
            />
          </div>

          {isSuccess && !loading && (
            <p
              className="reset-password-alert reset-password-alert--success"
              role="status"
              aria-live="polite"
            >
              {response.message || "Tu contraseña se actualizó correctamente. Serás redirigido al inicio de sesión en 3 segundos."}
            </p>
          )}

          {error && !loading && (
            <p
              className="reset-password-alert reset-password-alert--error"
              role="alert"
              aria-live="assertive"
            >
              Error: {error}
            </p>
          )}

          <button
            className="reset-password-button"
            type="submit"
            disabled={isBusy}
          >
            {loading ? "Guardando…" : "Cambiar contraseña"}
          </button>
        </form>

        {error && !loading && (
          <p className="reset-password-footer">
            Las instrucciones pueden haber vencido o ya fueron utilizadas.{" "}
            <Link className="reset-password-link" to="/forgot-password">
              Solicitar nuevas instrucciones
            </Link>
          </p>
        )}

        <p className="reset-password-footer">
          ¿Recordaste tu contraseña?{" "}
          <Link className="reset-password-link" to="/login">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  )
}
