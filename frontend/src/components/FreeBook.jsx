import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../../public/list.json";
import Crads from "./Crads";


function FreeBook() {
  const filterdata = list.filter((data) => data.category === "Free");
  console.log(filterdata);

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
      <div>
        <h1 className="text-semibold text-xl pd-2">Free Order Courses</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero optio
          obcaecati quaerat asperiores quas iure quis, fugiat sit suscipit
          alias. Consequuntur provident mollitia animi omnis eaque iure iste
          aut! Ipsum!
        </p>

        <div>
          <Slider {...settings}>
            {filterdata.map((item) => (
              <Crads item={item} key={item.id} />
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
}

export default FreeBook;
