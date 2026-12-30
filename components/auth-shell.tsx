import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function AuthShell({ title, subtitle, children }: Props) {
  return (
    <main className="auth-page">
      <section className="brand-panel" aria-label="BusinessPilot information">
        <div className="brand-decoration brand-decoration-one" />
        <div className="brand-decoration brand-decoration-two" />
        <div className="brand-content">
          <div className="brand-topline">
            <Image
              src="/branding/app_icon.png"
              alt="BusinessPilot logo"
              width={46}
              height={46}
              className="brand-logo"
              priority
            />
            <span className="workspace-pill">Enterprise Workspace</span>
          </div>

          <div className="brand-copy">
            <h1>BusinessPilot - Smart Inventory and Intelligent Business Management System</h1>
            <p className="brand-description">
              A premium enterprise workspace for operations, finance, and team
              management — designed for clarity, control, and confident decisions.
            </p>
          </div>

          <div className="brand-benefits">
            <div className="benefit-row">
              <span className="benefit-mark">✓</span>
              <div>
                <h2>Secure access</h2>
                <p>Role-aware controls and protected sessions for your organization.</p>
              </div>
            </div>
            <div className="benefit-row">
              <span className="benefit-mark">✓</span>
              <div>
                <h2>Operational clarity</h2>
                <p>Consistent, professional workflows across your business modules.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="form-panel">
        <div className="mobile-brand">
          <Image
            src="/branding/app_icon.png"
            alt="BusinessPilot logo"
            width={42}
            height={42}
            className="brand-logo"
            priority
          />
          <span>BusinessPilot</span>
        </div>
        <div className="form-card">
          <div className="form-heading">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <div className="form-content">{children}</div>
          <p className="security-note">
            <span aria-hidden="true">▣</span> Your account information is protected.
          </p>
        </div>
        <p className="footer-copy">© 2026 BusinessPilot</p>
      </section>
    </main>
  );
}
