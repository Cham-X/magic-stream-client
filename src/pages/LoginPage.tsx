import { Link, useLocation, useNavigate } from "react-router-dom"
import { LoginForm } from "@/components/auth/LoginForm"
import { AuthLayout } from "@/components/layout/AuthLayout"

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? "/"

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to watch trailers and get your recommendations."
      footer={
        <>
          New to MagicStream?{" "}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm onSuccess={() => navigate(from, { replace: true })} />
    </AuthLayout>
  )
}
