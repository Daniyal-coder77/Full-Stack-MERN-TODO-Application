import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const PASSWORD_MIN = 8;

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  function getPasswordError() {
    if (!password) return null;
    if (password.length < PASSWORD_MIN) return `At least ${PASSWORD_MIN} characters`;
    if (!/[A-Za-z]/.test(password)) return 'Include at least one letter';
    if (!/[0-9]/.test(password)) return 'Include at least one number';
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Full name is required');
      return;
    }
    if (!phone.trim()) {
      setError('Phone number is required');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    const pwdErr = getPasswordError();
    if (pwdErr) {
      setError(pwdErr);
      return;
    }
    if (!agreeTerms) {
      setError('Please agree to the Terms and Privacy Policy');
      return;
    }

    setSubmitting(true);
    try {
      await signup({
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  }

  const pwdError = getPasswordError();
  const passwordsMatch = password && confirmPassword && password === confirmPassword;

  return (
    <div className="auth-page">
      <div className="auth-wrap auth-wrap--signup">
        <div className="auth-brand">
          <Link to="/" className="auth-brand-logo">App</Link>
          <h2>Create your account</h2>
          <p>Please provide your details to register.</p>
        </div>
        <div className="auth-card auth-card--wide">
          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="auth-error" role="alert">{error}</div>}
            <label className="auth-label">
              Full name <span className="auth-required">*</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Ahmed Khan"
                autoComplete="name"
                required
                disabled={submitting}
                className="auth-input"
              />
            </label>
            <label className="auth-label">
              Email address <span className="auth-required">*</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                autoComplete="email"
                required
                disabled={submitting}
                className="auth-input"
              />
            </label>
            <label className="auth-label">
              Phone number <span className="auth-required">*</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0300 1234567"
                autoComplete="tel"
                required
                disabled={submitting}
                className="auth-input"
              />
            </label>
            <label className="auth-label">
              Password <span className="auth-required">*</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={`At least ${PASSWORD_MIN} characters, letter and number`}
                autoComplete="new-password"
                required
                disabled={submitting}
                minLength={PASSWORD_MIN}
                className={`auth-input ${pwdError ? 'auth-input--error' : ''}`}
              />
              {pwdError && <span className="auth-hint auth-hint--error">{pwdError}</span>}
            </label>
            <label className="auth-label">
              Confirm password <span className="auth-required">*</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                autoComplete="new-password"
                required
                disabled={submitting}
                className={`auth-input ${confirmPassword && !passwordsMatch ? 'auth-input--error' : ''}`}
              />
              {confirmPassword && !passwordsMatch && (
                <span className="auth-hint auth-hint--error">Passwords do not match</span>
              )}
            </label>
            <label className="auth-check auth-check--block">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                disabled={submitting}
              />
              <span>I agree to the <Link to="/signup">Terms of Service</Link> and <Link to="/signup">Privacy Policy</Link></span>
            </label>
            <button type="submit" className="auth-submit" disabled={submitting}>
              {submitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
        <Link to="/" className="auth-back">← Back to home</Link>
      </div>
    </div>
  );
}
