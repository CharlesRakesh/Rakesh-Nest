import { useRef } from "react";
import SliderLib from "react-slick";

const Slider = (SliderLib as any).default ?? SliderLib;

const slides = [
  {
    image: "assets/imgs/slider/slider-1.png",
    title: (
      <>
        Dont miss amazing <br />
        grocery deals
      </>
    ),
    subtitle: "Sign up for the daily newsletter",
  },
  {
    image: "assets/imgs/slider/slider-2.png",
    title: (
      <>
        Fresh Vegetables <br />
        Big discount
      </>
    ),
    subtitle: "Save up to 50% off on your first order",
  },
];

const HeroSlider = () => {
  
  const sliderRef = useRef<any>(null);

  const settings = {
    dots: true,
    fade: true,
    arrows: false, // disable react-slick arrows
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <section className="home-slider position-relative mb-30">
      <div className="container">
        <div className="home-slide-cover mt-30">
          
          {/* Custom Arrow Wrapper */}
          <div className="slider-arrow hero-slider-1-arrow">
            <span
              className="slider-btn slider-prev slick-arrow"
              onClick={() => sliderRef.current?.slickPrev()}
            >
              <i className="fi-rs-angle-left"></i>
            </span>

            <span
              className="slider-btn slider-next slick-arrow"
              onClick={() => sliderRef.current?.slickNext()}
            >
              <i className="fi-rs-angle-right"></i>
            </span>
          </div>

          <Slider
            ref={sliderRef}
            {...settings}
            className="hero-slider-1 style-4 dot-style-1 dot-style-1-position-1"
          >
            {slides.map((slide, index) => (
              <div key={index}>
                <div
                  className="single-hero-slider single-animation-wrap"
                  style={{
                    backgroundImage: `url(${slide.image})`,
                  }}
                >
                  <div className="slider-content">
                    <h1 className="display-2 mb-40">
                      {slide.title}
                    </h1>

                    <p className="mb-65">
                      {slide.subtitle}
                    </p>

                    <form className="form-subcriber d-flex">
                      <input
                        type="email"
                        placeholder="Your email address"
                      />

                      <button
                        className="btn"
                        type="submit"
                      >
                        Subscribe
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            ))}
          </Slider>

        </div>
      </div>
    </section>
  );
};

export default HeroSlider;