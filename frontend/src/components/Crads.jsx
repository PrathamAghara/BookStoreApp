import React from "react";

function Crads({ item }) {
  console.log(item);
  return (
    <>
      <div className="mt-4 my-3 p-3 ">
        <div className="card bg-base-100 w-96 shadow-sm position-relative hover:scale-105 duration-200 dark:bg-slate-800 dark:text-white  dark:border-[1px]">
          <figure>
            <img
              src={item.image}
              alt="Shoes"
            />
          </figure>
          <div className="card-body flex-wrap">
            <h2 className="card-title">
              {item.name}
              <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p>
              {item.title}
            </p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline " >${item.price}</div>
              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] hover:bg-pink-600 duration-200 ">Buy Now</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Crads;
