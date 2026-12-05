import { useState } from "react";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Backend authentication will be connected here.
    console.log("Login submitted");
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-logo">
          <h1>Shop<span>Sphere</span></h1>
          <p>Welcome back! Please login to your account.</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="/forgot-password">Forgot Password?</a>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

        <div className="login-divider">
          <span>OR</span>
        </div>

        <button className="google-btn" type="button">
          Continue with Google
        </button>

        <p className="signup-text">
          Don't have an account?
          <a href="/signup"> Create Account</a>
        </p>

      </div>

    </div>
  );
}

export default Login;