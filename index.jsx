import { FaLock, FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';
function Login() {
    return (
      <div className="log-space">
       <div className="wrapper">
        <form onSubmit={(e) => e.preventDefault()}>
          <h1>LOG IN</h1>
  
          <div className="input-box">
            <input type="text" placeholder="Username"  />
            <FaUser className="icon"/>
          </div>
  
          <div className="input-box">
            <input type="password" placeholder="Password" />
            <FaLock className="icon"/>
          </div>
  
          <div className="remember-forgot">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#"className="forgot-link">Forgot password?</a>
          </div>
          <Link to="/">
          <button type="submit">Submit</button>
          </Link>
          <div className="register-link">
            <p>
              Don't have an account? <a className="register">Register</a>
            </p>
          </div>
        </form>
      </div>
      </div>

    );
  }
  
  export default Login;