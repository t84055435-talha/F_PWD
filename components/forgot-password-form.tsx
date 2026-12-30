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

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setNotice({ kind: "error", message: "Email is required" });
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      setNotice({ kind: "error", message: "Enter a valid email" });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail }),
      });
      const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
      if (!response.ok) {
        setNotice({ kind: "error", message: responseMessage(data, "Unable to send reset link. Please try again.") });
      } else {
        setNotice({ kind: "success", message: responseMessage(data, "If an account exists for this email, a password reset link will be sent.") });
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
        <label className="field-label" htmlFor="email">Email</label>
        <input
          id="email"
          className="auth-input"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={loading}
        />
        {notice && (
          <div className={`notice notice-${notice.kind}`} role="status">
            {notice.message}
          </div>
        )}
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? <><span className="spinner" /> Sending...</> : "Send reset link"}
        </button>
      </form>
      <p className="form-alternate">
        Already have a reset token? <Link href="/reset-password">I have a reset token</Link>
      </p>
    </>
  );
}
