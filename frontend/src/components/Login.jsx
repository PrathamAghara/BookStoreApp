import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (dialog) => console.log(dialog);

  return (
    <>
      <div>
        <dialog id="my_modal_3" className="modal">
          <div className="modal-box">
            <form onSubmit={handleSubmit(onSubmit)} method="dialog">
              {/* if there is a button in form, it will close the modal */}
               {/* Close button */}
                <Link
                  to="/"
                  className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                >
                  ✕
                </Link>
              <h3 className="font-bold text-lg">Login</h3>
              <div className="mt-4 space-y-4">
                <label className="label">Email :</label>
                <br />
                <input
                  type="email"
                  className="input"
                  placeholder="enter your email"
                  {...register("email", { required: true })}
                />
                <br />
                {errors.email && (
                  <span className="text-sm text-red-500">
                    This email field is required
                  </span>
                )}
                <br />
                <label className="label">Password :</label>
                <br />
                <input
                  type="password"
                  className="input"
                  placeholder="enter your password"
                  {...register("password", { required: true })}
                />
                <br />
                {errors.password && (
                  <span className="text-sm text-red-500">
                    This password field is required
                  </span>
                )}
                <br />
              </div>
              <div className="mt-4 flex justify-between items-center">
                <button className="btn btn-outline btn-dark text-white rounded-md">
                  Login
                </button>
                <p>
                  New Registered?{" "}
                  <Link
                    to="/signup"
                    className="text-blue-500 underline cursor-pointer"
                  >
                    Signup
                  </Link>{" "}
                  
                </p>
              </div>
            </form>
          </div>
        </dialog>
      </div>
    </>
  );
}

export default Login;
