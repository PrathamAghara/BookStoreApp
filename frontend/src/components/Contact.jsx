import React from 'react' 
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import Login from "./Login";

function Contact() {
   const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (dialog) => console.log(dialog);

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
                <h3 className="font-bold text-2xl">Contact Us</h3>

                {/* name */}
                <label className="label">Name :</label>
                <br />
                <input
                  type="text"
                  className="input"
                  placeholder="enter your name"
                  {...register("name", { required: true })}
                />
                {errors.name && (
                  <span className="text-sm text-red-500">
                    This name field is required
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

                {/* message */}
                <br />
                <label className="label">Message :</label>
                <textarea
                  type="text"
                  className="textarea"
                  placeholder="enter your message"
                  {...register("message", { required: true })}
                />
                {errors.message && (
                  <span className="text-sm text-red-500">
                    This Message field is required
                  </span>
                )}

                {/** submit button */}
                <div className="mt-4 flex justify-between items-center">
                  <button className="btn btn-outline btn-dark text-white rounded-md">
                    Submit
                  </button>
                 
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact
