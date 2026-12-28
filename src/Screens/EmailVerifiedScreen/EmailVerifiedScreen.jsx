import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { verifyEmail } from "../../services/authService.js"
import "./EmailVerifiedScreen.css"

export default function EmailVerifiedScreen() {
  const { "verification-token": verificationToken } = useParams()

  const [loading, setLoading] = useState(true)
  const [response, setResponse] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true
    const inicio = Date.now()
    const tiempoMinimoMs = 2000

    async function verificarCuenta() {
      let data = null
      let errorConexion = false

      try {
        data = await verifyEmail(verificationToken)
      } catch {
        errorConexion = true
      }

      const restante = Math.max(0, tiempoMinimoMs - (Date.now() - inicio))
      if (restante > 0) {
        await new Promise((resolve) => setTimeout(resolve, restante))
      }

      if (!activo) return

      if (errorConexion) {
        setError("No se pudo conectar con el servidor. Intentá nuevamente.")
      } else if (!data.ok) {
        setError(data.message || "No se pudo verificar tu correo electrónico")
      } else {
        setResponse(data)
      }

      setLoading(false)
    }

    verificarCuenta()

    return () => {
      activo = false
    }
  }, [verificationToken])

  return (
    <main className="email-verified-screen">
      <div className="email-verified-card">
        <div className="email-verified-brand">
          <svg
            className="email-verified-logo"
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
          <span className="email-verified-wordmark">Slack</span>
        </div>

        <header className="email-verified-header">
          <h1 className="email-verified-title">Verificación de correo electrónico</h1>
          <p className="email-verified-subtitle">
            {loading
              ? "Estamos validando tu cuenta, aguarda unos instantes."
              : response
                ? "Tu cuenta está lista para usarse."
                : "No pudimos validar tu cuenta."}
          </p>
        </header>

        <div className="email-verified-status" aria-live="polite">
          {loading && (
            <div className="email-verified-loading" role="status">
              <span className="email-verified-spinner" aria-hidden="true"></span>
              <span>Verificando tu correo electrónico…</span>
            </div>
          )}

          {!loading && response && (
            <p className="email-verified-alert email-verified-alert--success" role="status">
              {response.message || "Correo electrónico verificado con éxito"}
            </p>
          )}

          {!loading && error && (
            <p className="email-verified-alert email-verified-alert--error" role="alert">
              {error}
            </p>
          )}
        </div>

        {!loading && (
          <div className="email-verified-actions">
            <Link className="email-verified-button" to="/login">
              Iniciar sesión
            </Link>
            {error && (
              <Link className="email-verified-link" to="/resend-verification-email">
                Reenviar correo de verificación
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
