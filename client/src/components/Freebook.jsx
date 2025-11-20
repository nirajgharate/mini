import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./Cards"
import { useEffect, useState } from "react";

function Freebook() {
    const [list, setList] = useState([])
    
    useEffect(() => {
        fetch('/list.json')
            .then(res => res.json())
            .then(data => setList(data))
            .catch(err => console.error('Failed to load list.json:', err))
    }, [])
    
    const filterData = list.filter((data) => data.category === "Free")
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
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 dark:bg-slate-900 dark:text-white py-8">
        <div>
          <h1 className="font-semibold text-xl pb-2 pt-6 dark:text-white">
            Free Offered Course
        </h1>
        <p className="dark:text-gray-300">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, et totam. Tempora amet atque expedita
        </p>
        </div>
      <div>
        <Slider {...settings}>
        {filterData.map((item)=>(
          <Cards item={item} key={item.id}/>
        ))}
      </Slider>
      </div>
      </div>
    </>
  )
}

export default Freebook
