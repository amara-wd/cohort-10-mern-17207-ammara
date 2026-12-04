
import type { ReactNode } from "react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => {
  return (
    <main className="auth-page">
      <div className="auth-decoration">
        <div className="auth-brand">
          <span className="auth-brand-icon">N</span>
          NoteSpace
        </div>

        <div className="auth-message">
          <p className="eyebrow">A SPACE FOR YOUR IDEAS</p>
          <h1>Make room for your thoughts.</h1>
          <p>
            Capture ideas, organize your work, and keep everything important
            in one simple place.
          </p>
          <div className="auth-decoration-card">
            <span>✦</span>
            "Great ideas deserve a place to live."
          </div>
        </div>

        <p className="auth-footer">Your thoughts. Your space. Your notes.</p>
      </div>

      <section className="auth-form-section">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            <span className="auth-brand-icon">N</span>
            NoteSpace
          </div>

          <p className="eyebrow">WELCOME TO NOTESPACE</p>
          <h2>{title}</h2>
          <p className="auth-subtitle">{subtitle}</p>

          {children}
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
