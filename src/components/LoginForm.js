import "./LoginForm.css"; // Import custom styles

function LoginForm() {
  return (
    <div className="login-container">
      <div className="form-section">
        <h2 className="login-title">Login</h2>
        <form className="login-form">
          <input type="email" placeholder="Enter your email" required />
          <input type="password" placeholder="Enter your password" required />
          <a href="#" className="forgot-password">Forget Password?</a>
          <button type="submit">Login</button>
        </form>
        <p className="signup-text">
          Don't have an account? <a href="#">signup now</a>
        </p>
      </div>
      <div className="image-section">
        <div className="overlay-text">
          <h2>Every New friend is a new adventure.</h2>
          <p>lets go to connect</p>
        </div>
      </div>
    </div>
  
  );
}

export default LoginForm;
