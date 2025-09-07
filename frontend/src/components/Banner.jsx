import React from "react";
import banner from "../../public/book.jpg.png";
function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-16 flex flex-col md:flex-row items-center my-10">
        <div className="w-full order-2 md:order-1 md:w-1/2 md:mt-25">
          <div className="space-y-12">
            <h1 className="text-5xl font-bold">
              Hello, Welcome here to learn something{" "}
              <span className="text-pink-500">new everyday!!! </span>
            </h1>
            <p className="text-xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero
              optio obcaecati quaerat asperiores quas iure quis, fugiat sit
              suscipit alias. Consequuntur provident mollitia animi omnis eaque
              iure iste aut! Ipsum!
            </p>
          <label className="input validator input-border flex items-center gap-2 width-full md:w-2/3">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </g>
            </svg>
            <input type="email" placeholder="mail@site.com" required />
          </label>
          <button className="btn mt-6 btn-secondary">Secondary</button>
          <div className="validator-hint hidden">Enter valid email address</div>
          </div>
        </div>
          <div className="w-small order-1 md:w-1/2">
            <img src={banner} alt="Banner" className=" h-85 mt-6" />
          </div>
      </div>
    </>
  );
}

export default Banner;
