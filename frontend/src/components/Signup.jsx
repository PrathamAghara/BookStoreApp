import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

function Signup() {
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
    };
    await axios
      .post("http://localhost:4001/user/signup", userInfo)
      .then((res) => {
        console.log(res.data);
        if (res.data) {
          toast.success("Signup Successfully");
          navigate(from, { replace: true });
        }
        localStorage.setItem("Users", JSON.stringify(res.data.user));
      })
      .catch((err) => {
        if (err.response) {
          console.log(err);
          toast.error("Error: " + err.response.data.message);
        }
      });
  };
  return (
    <>
      <div className="flex h-screen items-center justify-center ">
        <div className="border-[2px] p-6 rounded-lg shadow-lg w-96">
          <div>
            {/* if there is a button in form, it will close the modal */}
            <div className="relative mt-4 space-y-4">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="relative mt-4 space-y-4"
              >
                {/* Close button */}
                <Link
                  to="/"
                  className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                >
                  ✕
                </Link>

                {/* Heading */}
                <h3 className="font-bold text-lg">Signup</h3>

                {/* name */}
                <label className="label">Name :</label>
                <br />
                <input
                  type="text"
                  className="input"
                  placeholder="enter your fullname"
                  {...register("fullname", { required: true })}
                />
                {errors.fullname && (
                  <span className="text-sm text-red-500">
                    This fullname field is required
                  </span>
                )}

                {/* email */}
                <br />
                <label className="label">Email :</label>
                <input
                  type="email"
                  className="input"
                  placeholder="enter your email"
                  {...register("email", { required: true })}
                />
                {errors.email && (
                  <span className="text-sm text-red-500">
                    This email field is required
                  </span>
                )}

                {/* password */}
                <br />
                <label className="label">Password :</label>
                <input
                  type="password"
                  className="input"
                  placeholder="enter your password"
                  {...register("password", { required: true })}
                />
                {errors.password && (
                  <span className="text-sm text-red-500">
                    This password field is required
                  </span>
                )}

                {/** submit button */}
                <div className="mt-4 flex justify-between items-center">
                  <button className="btn btn-outline btn-dark text-white rounded-md">
                    Signup
                  </button>
                  <p>
                    Have account?{" "}
                    <Link 
                      className="text-blue-500 underline cursor-pointer"
                      onClick={() => {
                        document.getElementById("my_modal_3").showModal();
                      }}
                    >
                      Login
                    </Link>{" "}
                    <Login />
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
