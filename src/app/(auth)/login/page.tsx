import LoginForm from "./components/LoginForm";
import AuthShell from "../components/AuthShell";

//authentication
export default function LoginPage() {
  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  );
}
