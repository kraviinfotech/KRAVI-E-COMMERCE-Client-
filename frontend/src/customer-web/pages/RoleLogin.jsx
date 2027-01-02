import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  ShoppingBag,
  Store,
  LayoutDashboard,
} from 'lucide-react';
import { authService } from '../services/authService';
import { getLastRole, saveSession, setLastRole } from '../store/authStore';

export default function RoleLogin({ setView, onLogin }) {
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState(() => getLastRole());
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  const roles = [
    ['customer', 'Customer', ShoppingBag],
    ['vendor', 'Vendor', Store],
    ['admin', 'Admin', LayoutDashboard],
  ];
  const active = roles.find((x) => x[0] === role) || roles[0];

  async function forgot() {
    if (!identifier.trim()) {
      setError('Enter your mobile number or email first');
      return;
    }
    try {
      const x = await authService.forgotPassword({ identifier: identifier.trim(), role });
      setOtp(x.demoOtp || '');
      setMode('reset');
      setError(x.demoOtp ? 'OTP received and filled automatically' : 'OTP sent to your account');
    } catch (err) {
      setError(err.message || 'Unable to send OTP');
    }
  }

  async function submit(e) {
    e.preventDefault();
    setError('');

    if (mode === 'reset') {
      try {
        await authService.resetPassword({
          identifier: identifier.trim(),
          role,
          otp,
          newPassword: password,
        });
        setMode('login');
        return setError('Password reset successfully. Please sign in.');
      } catch (err) {
        return setError(err.message || 'Reset failed');
      }
    }

    const cleanId = identifier.trim();
    if (!cleanId || !password.trim()) {
      return setError('Mobile number / email and password are required');
    }

    if (mode === 'register' && !name.trim()) {
      return setError('Full name is required for first-time registration');
    }

    try {
      const res =
        mode === 'register'
          ? await authService.register({
              name: name.trim(),
              identifier: cleanId,
              password,
              role,
            })
          : await authService.login({
              identifier: cleanId,
              password,
              role,
            });
      setLastRole(role);
      saveSession(res.data);
      onLogin(res.data.user);
    } catch (err) {
      if (err.code === 'USER_NOT_FOUND') {
        setMode('register');
      } else if (err.code === 'ACCOUNT_EXISTS') {
        setMode('login');
      }
      setError(err.message || 'Sign in failed');
    }
  }

  return (
    <main className="login-page">
      <button type="button" className="login-back" onClick={() => setView('home')}>
        <ArrowLeft size={17} /> Back to CartNova
      </button>

      <div className="login-shell">
        <section className="login-visual">
          <div className="login-logo">
            cart<span>nova</span>
          </div>
          <h1>
            Welcome to your
            <br />
            <i>CartNova world.</i>
          </h1>
          <p>One account for shopping, vendors and administration.</p>
          <div className="login-trust">
            <ShieldCheck size={19} /> Secure access
          </div>
        </section>

        <form className="login-form" onSubmit={submit}>
          <div className="mobile-brand">
            cart<span>nova</span>
          </div>

          {mode !== 'reset' ? (
            <>
              <p className="eyebrow">
                {mode === 'register' ? 'CREATE ACCOUNT' : 'WELCOME BACK'}
              </p>
              <h2>{mode === 'register' ? 'First-time Sign Up' : 'Sign in to continue'}</h2>

              <div className="role-tabs">
                {roles.map(([v, l, I]) => (
                  <button
                    key={v}
                    type="button"
                    className={role === v ? 'selected' : ''}
                    onClick={() => {
                      setRole(v);
                      if (v === 'admin' && !identifier.trim()) {
                        setIdentifier('Admin@gmail.com');
                      } else if (v !== 'admin' && identifier.toLowerCase() === 'admin@gmail.com') {
                        setIdentifier('');
                      }
                      setError('');
                    }}
                  >
                    <I size={16} />
                    {l}
                  </button>
                ))}
              </div>

              {mode === 'register' && (
                <>
                  <label>Full name</label>
                  <input
                    className="plain-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                  />
                </>
              )}

              <label>{role === 'admin' ? 'Admin Email (Single Admin: Admin@gmail.com)' : 'Mobile number or Email'}</label>
              <input
                className="plain-input"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={role === 'admin' ? 'Admin@gmail.com' : 'Enter mobile number or email'}
              />

              <label>
                Password{' '}
                <button type="button" className="forgot-link" onClick={forgot}>
                  Forgot password?
                </button>
              </label>
              <div className="password-input">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={show ? 'text' : 'password'}
                  placeholder="Enter your password"
                />
                <button type="button" onClick={() => setShow(!show)}>
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <button type="submit" className="login-submit">
                {mode === 'register'
                  ? `Create ${active[1]} Account →`
                  : `Sign In as ${active[1]} →`}
              </button>

              <p className="register-note" style={{ marginTop: 14 }}>
                {mode === 'login' ? (
                  <>
                    First time on CartNova?{' '}
                    <b
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setMode('register');
                        setError('');
                      }}
                    >
                      Create Account
                    </b>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <b
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setMode('login');
                        setError('');
                      }}
                    >
                      Sign In
                    </b>
                  </>
                )}
              </p>
            </>
          ) : (
            <>
              <p className="eyebrow">RESET PASSWORD</p>
              <h2>Verify OTP</h2>
              <p className="login-subtitle">OTP has been filled automatically.</p>
              <label>OTP</label>
              <input
                className="plain-input"
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <label>New password</label>
              <input
                className="plain-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a new password"
              />
              <button type="submit" className="login-submit">
                Reset password
              </button>
              <button
                type="button"
                className="text-button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
              >
                ← Back to Sign In
              </button>
            </>
          )}

          {error && <p className="login-error">{error}</p>}
        </form>
      </div>
    </main>
  );
}
