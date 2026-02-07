import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

export default function Home() {
  const { user, logout } = useAuth();

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="home-header-left">
          <h1 className="home-logo">App</h1>
          <span className="home-greeting">Hello, {user?.name || 'User'}</span>
        </div>
        <div className="home-header-right">
          <Link to="/agent" className="home-nav-link">AI Agent</Link>
          <button type="button" onClick={logout} className="home-logout">
            Log out
          </button>
        </div>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <h2>Welcome to your dashboard</h2>
          <p>Manage your account and get help from our AI agent or reach us on WhatsApp anytime.</p>
        </section>

        <section className="home-cards">
          <Link to="/agent" className="home-card home-card--agent">
            <span className="home-card-icon">💬</span>
            <h3>AI Agent</h3>
            <p>Chat with our AI assistant for instant answers and support.</p>
            <span className="home-card-cta">Open chat →</span>
          </Link>
          <a
            href="https://wa.me/923171947677"
            target="_blank"
            rel="noopener noreferrer"
            className="home-card home-card--whatsapp"
          >
            <span className="home-card-icon">📱</span>
            <h3>WhatsApp</h3>
            <p>Contact us on WhatsApp: 0317 1947677</p>
            <span className="home-card-cta">Chat now →</span>
          </a>
        </section>

        <section className="home-profile">
          <h3>Your account</h3>
          <div className="home-profile-grid">
            <div className="home-profile-item">
              <span className="home-profile-label">Name</span>
              <span className="home-profile-value">{user?.name || '—'}</span>
            </div>
            <div className="home-profile-item">
              <span className="home-profile-label">Email</span>
              <span className="home-profile-value">{user?.email || '—'}</span>
            </div>
            <div className="home-profile-item">
              <span className="home-profile-label">Phone</span>
              <span className="home-profile-value">{user?.phone || '—'}</span>
            </div>
          </div>
        </section>

        <section className="home-footer-note">
          <p>Need help? Use the AI Agent or WhatsApp button on the screen.</p>
        </section>
      </main>
    </div>
  );
}
