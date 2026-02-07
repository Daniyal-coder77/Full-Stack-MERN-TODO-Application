import { Link } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <div className="landing-logo">App</div>
        <nav className="landing-nav">
          <Link to="/login" className="landing-nav-link">Log in</Link>
          <Link to="/signup" className="landing-nav-btn">Create account</Link>
        </nav>
      </header>
      <main className="landing-hero">
        <h1 className="landing-title">Welcome to your professional workspace</h1>
        <p className="landing-subtitle">
          Sign in to access your dashboard, AI agent, and more. New here? Create an account to get started.
        </p>
        <div className="landing-cta">
          <Link to="/signup" className="landing-cta-primary">Create account</Link>
          <Link to="/login" className="landing-cta-secondary">Log in</Link>
        </div>
      </main>
      <footer className="landing-footer">
        <p>Secure login • Your data is protected</p>
      </footer>
    </div>
  );
}
