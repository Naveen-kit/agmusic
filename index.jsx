import { FaLock, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

function Login() {
  return (
    <>
      <style>{`
        .log-space{
          width: 100%;
          height: 85vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: url(./assets/my-web-back.jpg);
          background-size: cover;
          background-position: center;
        }

        .wrapper{
          background: transparent;
          border: 2px solid rgba(255, 255, 255, 0.219);
          backdrop-filter: blur(4px);
          box-shadow: 0 0 4px black;
          width: 37%;
          color: white;
          font-family: system-ui;
          border-radius: 1rem;
          padding: 2rem 1.7rem;
        }

        .wrapper h1{
          text-align: center;
          font-size: 3rem;
        }

        .input-box{
          width: 100%;
          margin: 2rem 0;
          height: 2.8rem;
          position: relative;
        }

        .input-box input{
          width: 100%;
          height: 100%;
          border-radius: 2rem;
          background: transparent;
          border: none;
          outline: none;
          border: 0.2rem solid #ffffff6b;
          color: white;
          font-size: 1.11rem;
          padding: 1rem 3rem 1rem 1rem;
        }

        .input-box input::placeholder{
          color: white;
        }

        .icon{
          position: absolute;
          right: 1.5rem;
          font-size: 1.1rem;
          top: 30%;
        }

        .remember-forgot{
          display: flex;
          justify-content: space-between;
          font-size: 1.11rem;
          margin: -0.6rem 1rem 0.8rem;
        }

        .remember-forgot label input{
          accent-color: white;
          margin: 0.4rem;
        }

        .remember-forgot a{
          text-decoration: none;
          color: white;
        }

        .remember-forgot a:hover{
          text-decoration: underline;
        }

        .wrapper button{
          width: 100%;
          height: 3rem;
          border-radius: 2rem;
          border: none;
          box-shadow: 0 0 1.5rem #00000061;
          font-weight: 700;
          font-size: 1.2rem;
          color: #000000ad;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .wrapper button:hover{
          box-shadow: 0 0 1.9rem #00000080;
          background-color: rgb(254 255 165 / 81%);
          font-size: 1.3rem;
        }

        .register-link{
          text-align: center;
          margin: 1.6rem 0 0.5rem 0;
          font-size: 1.11rem;
        }

        .register-link p a{
          font-weight: 700;
          text-decoration: none;
        }

        .register-link p a:hover{
          text-decoration: underline;
        }

        .register{
          cursor: pointer;
        }
      `}</style>

      <div className="log-space">
        <div className="wrapper">
          <form onSubmit={(e) => e.preventDefault()}>
            <h1>LOG IN</h1>

            <div className="input-box">
              <input type="text" placeholder="Username" />
              <FaUser className="icon" />
            </div>

            <div className="input-box">
              <input type="password" placeholder="Password" />
              <FaLock className="icon" />
            </div>

            <div className="remember-forgot">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="forgot-link">
                Forgot password?
              </a>
            </div>

            <Link to="/">
              <button type="submit">Submit</button>
            </Link>

            <div className="register-link">
              <p>
                Don't have an account?{" "}
                <a className="register">Register</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;