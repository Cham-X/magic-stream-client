import { Link, useNavigate } from "react-router-dom"
import { RegisterForm } from "@/components/auth/RegisterForm"
import { AuthLayout } from "@/components/layout/AuthLayout"

export default function RegisterPage() {
  const navigate = useNavigate()

  return (
    <AuthLayout
      title="Create your account"
      description="Pick the genres you love and we'll do the rest."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm onSuccess={() => navigate("/recommended", { replace: true })} />
    </AuthLayout>
  )
}
