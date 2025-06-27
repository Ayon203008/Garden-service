import React, { useContext } from "react"; 
import { NavLink } from "react-router"; 
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import LogInLottie from "../../assets/loginLottie.json";
import Lottie from "lottie-react";

const Login = () => {
  
  const { googleSignIn, signInUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInUser(email, password)
      .then((result) => {
        console.log(result);
        Swal.fire({
          position: "top-end", // fixed colon and quotes
          icon: "success",
          title: "Login successful",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          icon: "error",
          title: "Login failed",
          text: error.message,
        });
      });
  };

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        console.log(result);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Login successful",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          icon: "error",
          title: "Login failed",
          text: error.message,
        });
      });
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      <div className="flex flex-col lg:flex-row items-center gap-10 p-6 shadow-xl bg-white rounded-lg max-w-5xl w-full">
        {/* Lottie Animation */}
        <div className="w-full lg:w-1/2">
          <Lottie animationData={LogInLottie} loop={true} />
        </div>

        {/* Login Form */}
        <div className="card w-full lg:w-1/2 bg-base-100 shadow-sm">
          <div className="card-body">
            <h1 className="text-4xl font-bold text-center">Login Now!</h1>

            <form onSubmit={handleLogin} className="space-y-4 mt-4">
              <div>
                <label className="label">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input input-bordered w-full"
                  placeholder="Email"
                  required
                />
              </div>

              <div>
                <label className="label">Password</label>
                <input
                  name="password"
                  type="password"
                  className="input input-bordered w-full"
                  placeholder="Password"
                  required
                />
              </div>

              <p className="text-sm">
                Don’t have an account?
                <NavLink to="/register" className="text-green-700 ml-2">
                  Register
                </NavLink>
              </p>

              <button className="btn btn-neutral w-full">Login</button>

              <button
                onClick={handleGoogleSignIn}
                type="button"
                className="btn bg-white text-black border-gray-300 w-full flex items-center gap-2"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
                  alt="Google"
                  className="w-5 h-5"
                />
                Login with Google
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
