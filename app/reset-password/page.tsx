import AuthShell from "../../components/auth-shell";
import ResetPasswordForm from "../../components/reset-password-form";

type Props = {
  searchParams: Promise<{ token?: string | string[] }>;
};

export default async function ResetPasswordPage({ searchParams }: Props) {
  const params = await searchParams;
  const token = Array.isArray(params.token) ? params.token[0] : params.token;

  return (
    <AuthShell
      title="Reset password"
      subtitle="Paste the token from your email and choose a new password."
    >
      <ResetPasswordForm initialToken={token ?? ""} />
    </AuthShell>
  );
}
