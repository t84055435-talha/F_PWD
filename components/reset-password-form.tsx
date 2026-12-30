"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

type Notice = { kind: "success" | "error"; message: string } | null;

function responseMessage(data: Record<string, unknown>, fallback: string) {
  const error = data.error;
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string") return message;
  }
  for (const key of ["message", "detail"]) {
    if (typeof data[key] === "string") return data[key] as string;
  }
  return fallback;
}

export default function ResetPasswordForm({ initialToken }: { initialToken: string }) {
  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    if (!token.trim()) {
      setNotice({ kind: "error", message: "Reset token is required" });
      return;
    }
    if (!password) {
      setNotice({ kind: "error", message: "Password is required" });
      return;
    }
    if (password.length < 8) {
      setNotice({ kind: "error", message: "Use at least 8 characters" });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: token.trim(), new_password: password }),
      });
      const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
      if (!response.ok) {
        setNotice({ kind: "error", message: responseMessage(data, "Unable to reset password. Check your token and try again.") });
      } else {
        setNotice({ kind: "success", message: responseMessage(data, "Your password has been reset successfully. You can now sign in to BusinessPilot.") });
        setPassword("");
      }
    } catch {
      setNotice({ kind: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="auth-form" noValidate>
        <label className="field-label" htmlFor="token">Reset token</label>
        <input
          id="token"
          className="auth-input"
          type="text"
          autoComplete="one-time-code"
          placeholder="Paste the reset token from your email"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          disabled={loading}
        />

        <label className="field-label password-label" htmlFor="new-password">New password</label>
        <div className="password-wrap">
          <input
            id="new-password"
            className="auth-input"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Enter your new password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={loading}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <p className="field-hint">Use at least 8 characters.</p>

        {notice && (
          <div className={`notice notice-${notice.kind}`} role="status">
            {notice.message}
          </div>
        )}
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? <><span className="spinner" /> Resetting...</> : "Reset password"}
        </button>
      </form>
      <p className="form-alternate">
        Need a new reset link? <Link href="/forgot-password">Forgot password</Link>
      </p>
    </>
  );
}
