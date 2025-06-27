import React, { useContext } from "react";  
import { NavLink, useNavigate } from "react-router"; 


import Swal from "sweetalert2";
import { updateProfile } from "firebase/auth";
import { AuthContext } from "../../Context/AuthContext";

const Register = () => {
  const { createUser, googleSignIn, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;
    const email = e.target.email.value;
    console.log(name, photo, email, password);

    const regularExpression = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$/;
    if (!regularExpression.test(password)) {
      Swal.fire({
        icon: "error", // fixed syntax
        title: "Oops...",
        text: "Your password must have 1 uppercase, 1 lowercase, and a special character",
        footer: '<a href="#">Why do I have this issue?</a>',
      });
      return;
    }

    createUser(email, password)
      .then((result) => {
        console.log(result);

        updateProfile(result.user, {
          displayName: name,
          photoURL: photo,
        }).then(() => {
          setUser({ ...result.user, displayName: name, photoURL: photo });
        });

        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Registration successful",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          icon: "error",
          title: "Registration failed",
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
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <h1 className="text-5xl font-bold text-center mt-5">Register Now!</h1>
          <div className="card-body">
            <form className="fieldset" onSubmit={handleRegister}>
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input"
                placeholder="Enter your name"
                required
              />
              <label className="label">Photo URL</label>
              <input
                type="url"
                name="photo"
                className="input"
                placeholder="Photo url"
              />
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Email"
                required
              />
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input"
                placeholder="Password"
                required
              />
              <div>
                <li className="link link-hover">
                  Already have an account?{" "}
                  <NavLink to="/login" className="text-green-700 ml-2">
                    Login
                  </NavLink>
                </li>
              </div>
              <button className="btn btn-neutral mt-4">Register</button>
              <button
                type="button" // added type button to prevent form submit
                onClick={handleGoogleSignIn}
                className="btn mt-5 bg-white text-black border-[#e5e5e5]"
              >
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
