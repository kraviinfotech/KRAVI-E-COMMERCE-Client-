import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  ShoppingBag,
  Store,
  LayoutDashboard,
} from 'lucide-react';

const USERS_KEY = 'cartnova-users';

function readKnownUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveKnownUser(entry) {
  try {
    const list = readKnownUsers();
    const idLower = entry.identifier.toLowerCase();
    const idx = list.findIndex(
      (u) => u.identifier.toLowerCase() === idLower && u.role === entry.role
    );
    const next =
      idx >= 0
        ? list.map((u, i) => (i === idx ? { ...u, ...entry } : u))
        : [entry, ...list];
    localStorage.setItem(USERS_KEY, JSON.stringify(next));
  } catch {}
}

export default function RoleLogin({ setView, onLogin }) {
  const knownUsers = useMemo(() => readKnownUsers(), []);
  const [mode, setMode] = useState(knownUsers.length > 0 ? 'login' : 'register');
  const [role, setRole] = useState('customer');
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

  const findKnown = (idVal, targetRole) => {
    const clean = idVal.trim().toLowerCase();
    return readKnownUsers().find(
      (u) => u.identifier.toLowerCase() === clean && u.role === targetRole
    );
  };

  async function forgot() {
    if (!identifier.trim()) {
      setError('Enter your mobile number or email first');
      return;
    }
    try {
      const r = await fetch('http://localhost:5000/api/v1/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: identifier.trim() }),
      });
      const x = await r.json();
      if (!r.ok) return setError(x.message || 'Unable to send OTP');
      setOtp(x.demoOtp || '123456');
      setMode('reset');
      setError('OTP received and filled automatically');
    } catch {
      setOtp('123456');
      setMode('reset');
      setError('Demo OTP (123456) filled automatically');
    }
  }

  async function submit(e) {
    e.preventDefault();
    setError('');

    if (mode === 'reset') {
      try {
        const r = await fetch('http://localhost:5000/api/v1/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mobile: identifier.trim(), otp, newPassword: password }),
        });
        const x = await r.json();
        if (!r.ok) return setError(x.message || 'Reset failed');
      } catch {}
      const existing = findKnown(identifier, role);
      if (existing) {
        saveKnownUser({ ...existing, password });
      }
      setMode('login');
      return setError('Password reset successfully. Please sign in.');
    }

    const cleanId = identifier.trim();
    if (!cleanId || !password.trim()) {
      return setError('Mobile number / email and password are required');
    }

    const existingUser = findKnown(cleanId, role);

    if (mode === 'register') {
      if (!name.trim()) {
        return setError('Full name is required for first-time registration');
      }
    } else if (!existingUser) {
      // Returning user mode, but this mobile/email hasn't registered yet
      setMode('register');
      return setError('New account detected — please enter your Full Name once to continue.');
    } else if (existingUser.password && existingUser.password !== password) {
      return setError('Incorrect password. Try again or use Forgot password.');
    }

    const resolvedName = mode === 'register' ? name.trim() : existingUser.name;
    const isEmail = cleanId.includes('@');

    try {
      const r = await fetch('http://localhost:5000/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: resolvedName,
          mobile: cleanId,
          email: isEmail ? cleanId : undefined,
          password,
          role,
        }),
      });
      const x = await r.json();
      if (!r.ok) return setError(x.message || 'Sign in failed');
      saveKnownUser({
        name: resolvedName,
        identifier: cleanId,
        mobile: isEmail ? existingUser?.mobile || '' : cleanId,
        email: isEmail ? cleanId : existingUser?.email || '',
        password,
        role,
      });
      sessionStorage.setItem('cartnova-session', JSON.stringify(x.data));
      onLogin(x.data.user);
    } catch {
      const userObj = {
        id: existingUser?.id || `u-${Date.now()}`,
        name: resolvedName,
        mobile: isEmail ? existingUser?.mobile || '' : cleanId,
        email: isEmail ? cleanId : existingUser?.email || '',
        role,
      };
      saveKnownUser({
        ...userObj,
        identifier: cleanId,
        password,
      });
      const fallbackData = {
        token: `local-${Date.now()}`,
        user: userObj,
      };
      sessionStorage.setItem('cartnova-session', JSON.stringify(fallbackData));
      onLogin(userObj);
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

              <label>Mobile number or Email</label>
              <input
                className="plain-input"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter mobile number or email"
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
