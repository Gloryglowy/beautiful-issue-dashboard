import { Link } from "react-router-dom";

function AuthPage({ mode = "login" }) {
  const isSignup = mode === "signup";
  const title = isSignup ? "Create an account" : "Welcome back";
  const subtitle = isSignup
    ? "Set up your workspace to track and resolve issues efficiently."
    : "Sign in to continue to your issue dashboard.";

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <div className="auth-brand">IssueFlow</div>
        <h1>{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>

        <form className="auth-form">
          {isSignup && (
            <label>
              Full name
              <input type="text" placeholder="Alex Johnson" required />
            </label>
          )}

          <label>
            Email address
            <input type="email" placeholder="you@company.com" required />
          </label>

          <label>
            Password
            <input type="password" placeholder="Enter your password" required />
          </label>

          {isSignup && (
            <label>
              Confirm password
              <input type="password" placeholder="Confirm password" required />
            </label>
          )}

          {!isSignup && (
            <div className="auth-row">
              <label className="checkbox">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#" className="auth-inline-link">
                Forgot password?
              </a>
            </div>
          )}

          {isSignup && (
            <p className="auth-terms">
              By creating an account, you agree to our Terms and Privacy Policy.
            </p>
          )}

          <button type="submit">{isSignup ? "Create Account" : "Sign In"}</button>
        </form>

        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <Link to={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Sign in" : "Create one"}
          </Link>
        </p>
      </div>
    </section>
  );
}

export default AuthPage;
