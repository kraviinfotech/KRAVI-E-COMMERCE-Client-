import React from 'react';

export default function Auth({ setView }) {
  return (
    <main className="auth">
      <div className="auth-card">
        <div className="brand">
          cart<span>nova</span>
        </div>
        <h1>Welcome back</h1>
        <p>Sign in to manage orders, wishlist and more.</p>
        <input placeholder="Email or mobile number" />
        <input placeholder="Password" type="password" />
        <button className="primary wide" onClick={() => setView('home')}>
          Sign in
        </button>
        <button className="link">Forgot password?</button>
        <hr />
        <p>
          New to CartNova? <b>Create account</b>
        </p>
      </div>
    </main>
  );
}
