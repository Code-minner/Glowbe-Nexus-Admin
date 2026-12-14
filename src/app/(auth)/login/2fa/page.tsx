import AuthShell from "../../components/AuthShell";
import TwoFactorForm from "./components/TwoFactorForm";

export default function TwoFactorPage() {
  return (
    <AuthShell>
      <TwoFactorForm />
    </AuthShell>
  );
}
