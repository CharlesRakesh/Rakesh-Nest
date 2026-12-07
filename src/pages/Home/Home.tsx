import { useRef } from "react";
import SliderLib from "react-slick";
import HeroSlider from '../../components/HeroSlider/HeroSlider';
import SectionComment from "../../components/SectionComment/SectionComment";
import ProductsTabs from "../../components/Product/ProductsTabs";
import ProductsSales from "../../components/Product/ProductsSales";
import Countdown from "../../components/Offer/Countdown";
import Offer from "../../components/Offer/Offer";
import QuickView from "../../components/QuickView/QuickView";


const Slider = (SliderLib as any).default ?? SliderLib;


const Featured_Categories = [
  {
    title: "Cake & Milk",
    image: "assets/imgs/shop/cat-13.png",
    items: 26,
    bg_c: "bg-9",
    animDelay: "0.1s",
  },
  {
    title: "Organic Kiwi",
    image: "assets/imgs/shop/cat-12.png",
    items: 28,
    bg_c: "bg-10",
    animDelay: "0.2s",
  },
  {
    title: "Peach",
    image: "assets/imgs/shop/cat-11.png",
    items: 14,
    bg_c: "bg-11",
    animDelay: "0.3s",
  },
  {
    title: "Red Apple",
    image: "assets/imgs/shop/cat-9.png",
    items: 54,
    bg_c: "bg-12",
    animDelay: "0.4s",
  },
  {
    title: "Snack",
    image: "assets/imgs/shop/cat-3.png",
    items: 56,
    bg_c: "bg-13",
    animDelay: "0.5s",
  },
  {
    title: "Vegetables",
    image: "assets/imgs/shop/cat-1.png",
    items: 72,
    bg_c: "bg-14",
    animDelay: "0.6s",
  },
  {
    title: "Strawberry",
    image: "assets/imgs/shop/cat-2.png",
    items: 36,
    bg_c: "bg-15",
    animDelay: "0.7s",
  },
  {
    title: "Black plum",
    image: "assets/imgs/shop/cat-4.png",
    items: 123,
    bg_c: "bg-12",
    animDelay: "0.8s",
  },
  {
    title: "Custard apple",
    image: "assets/imgs/shop/cat-5.png",
    items: 34,
    bg_c: "bg-10",
    animDelay: "0.9s",
  },
  {
    title: "Coffe & Tea",
    image: "assets/imgs/shop/cat-14.png",
    items: 89,
    bg_c: "bg-12",
    animDelay: "1s",
  },
  {
    title: "Headphone",
    image: "assets/imgs/shop/cat-15.png",
    items: 87,
    bg_c: "bg-11",
    animDelay: "0",
  },
];

const Shop_Categories = [
  {
    title: (
      <>
        Milks and <br />Dairies
      </>
    ),
    image: "assets/imgs/theme/icons/category-1.svg",
    animDelay: "0.1s",
  },
  {
    title: (
      <>
        Wines &amp; <br /> Alcohol
      </>
    ),
    image: "assets/imgs/theme/icons/category-2.svg",
    animDelay: "0.2s",
  },
  {
    title: (
      <>
        Clothing &amp; <br />Beauty
      </>
    ),
    image: "assets/imgs/theme/icons/category-3.svg",
    animDelay: "0.3s",
  },
  {
    title: (
      <>
        Pet Foods <br />&amp; Toy
      </>
    ),
    image: "assets/imgs/theme/icons/category-4.svg",
    animDelay: "0.4s",
  },
  {
    title: (
      <>
        Packaged <br />fast Foods
      </>
    ),
    image: "assets/imgs/theme/icons/category-5.svg",
    animDelay: "0.5s",
  },
  {
    title: (
      <>
        Baking <br />material
      </>
    ),
    image: "assets/imgs/theme/icons/category-6.svg",
    animDelay: "0.6s",
  },
  {
    title: (
      <>
        Vegetables <br />&amp; tubers
      </>
    ),
    image: "assets/imgs/theme/icons/category-7.svg",
    animDelay: "0.7s",
  },
  {
    title: (
      <>
        Fresh <br />Seafood
      </>
    ),
    image: "assets/imgs/theme/icons/category-8.svg",
    animDelay: "0.8s",
  },
  {
    title: (
      <>
        Noodles <br />Rice
      </>
    ),
    image: "assets/imgs/theme/icons/category-9.svg",
    animDelay: "0s",
  },
  {
    title: (
      <>
        Fastfood
      </>
    ),
    image: "assets/imgs/theme/icons/category-10.svg",
    animDelay: "0.1s",
  },
  {
    title: (
      <>
        Ice cream
      </>
    ),
    image: "assets/imgs/theme/icons/category-11.svg",
    animDelay: "0.2s",
  },
]

const Home = () => {

  const Featured_Categories_sliderRef = useRef<any>(null);

  const Shop_Categories_sliderRef = useRef<any>(null);

  const Featured_Categories_Settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 10,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false, // disable react-slick arrows

    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 6,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
    ],
  };

  const Shop_Categories_Settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 8,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false, // disable react-slick arrows

    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 6,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
    ],
  };

  return (
    <>
      <SectionComment start="Start Offer" end="End Offer">
        <Offer />
      </SectionComment>

      <SectionComment start="Start Quick view" end="End Quick view">
        <QuickView />
      </SectionComment>

      <SectionComment start="Start Hero Slider" end="End Hero Slider">
        <HeroSlider />
      </SectionComment>

      <SectionComment start="Start Shop Categories" end="End Shop Categories">
        <section className="shop-categories section-padding">
          <div className="container wow animate__animated animate__fadeIn">
            <div className="section-title">
              <div className="title">
                <h3>Shop by Categories</h3>
                <a className="show-all" href="shop-grid-right.html">
                  All Categories
                  <i className="fi-rs-angle-right"></i>
                </a>
              </div>
              <div className="slider-arrow slider-arrow-2 flex-right carausel-10-columns-arrow" id="carausel-10-columns-arrows">
                <span
                  className="slider-btn slider-prev slick-arrow"
                  onClick={() => Shop_Categories_sliderRef.current?.slickPrev()}
                >
                  <i className="fi-rs-arrow-small-left"></i>
                </span>
                <span
                  className="slider-btn slider-next slick-arrow"
                  onClick={() => Shop_Categories_sliderRef.current?.slickNext()}
                >
                  <i className="fi-rs-arrow-small-right"></i>
                </span>
              </div>
            </div>
            <div className="carausel-8-columns-cover position-relative">
              <Slider ref={Shop_Categories_sliderRef} {...Shop_Categories_Settings}>
                {Shop_Categories.map((item, index) => (
                  <div key={index}>
                    <div className="card-1  wow animate__animated animate__fadeInUp" style={{ animationDelay: item.animDelay, }}>
                      <figure className="img-hover-scale overflow-hidden">
                        <a href="shop-grid-right.html" tabIndex={-1}>
                          <img src={item.image} alt="" />
                        </a>
                      </figure>
                      <h6>
                        <a href="shop-grid-right.html" tabIndex={0}>{item.title}</a>
                      </h6>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </section>
      </SectionComment>

      <SectionComment start="Start Banners" end="End Banners">
        <section className="banners mb-25">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-md-6">
                <div className="banner-img wow animate__animated animate__fadeInUp">
                  <img src="assets/imgs/banner/banner-1.png" alt="" />
                  <div className="banner-text">
                    <h4>
                      Everyday Fresh &amp; <br />Clean with Our<br />
                      Products
                    </h4>
                    <a href="shop-grid-right.html" className="btn btn-xs">Shop Now <i className="fi-rs-arrow-small-right"></i></a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="banner-img wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.2s' }}>
                  <img src="assets/imgs/banner/banner-2.png" alt="" />
                  <div className="banner-text">
                    <h4>
                      Make your Breakfast<br />
                      Healthy and Easy
                    </h4>
                    <a href="shop-grid-right.html" className="btn btn-xs">Shop Now <i className="fi-rs-arrow-small-right"></i></a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 d-md-none d-lg-flex">
                <div className="banner-img mb-sm-0 wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.4s' }}>
                  <img src="assets/imgs/banner/banner-3.png" alt="" />
                  <div className="banner-text">
                    <h4>The best Organic <br />Products Online</h4>
                    <a href="shop-grid-right.html" className="btn btn-xs">Shop Now <i className="fi-rs-arrow-small-right"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionComment>

      <SectionComment start="Start Popular Products" end="End Popular Products">
        <ProductsTabs />
      </SectionComment>

      <SectionComment start="Start Best Sales" end="End Best Sales">
        <ProductsSales />
      </SectionComment>

      <SectionComment start="Start Deals" end="End Deals">
        <section className="section-padding pb-5">
          <div className="container">
            <div className="section-title wow animate__animated animate__fadeIn">
              <h3 className="">Deals Of The Day</h3>
              <a className="show-all" href="shop-grid-right.html">
                All Deals
                <i className="fi-rs-angle-right"></i>
              </a>
            </div>
            <div className="row">
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp">
                  <div className="product-img-action-wrap">
                    <div className="product-img">
                      <a href="shop-product-right.html">
                        <img src="assets/imgs/banner/banner-5.png" alt="" />
                      </a>
                    </div>
                  </div>
                  <div className="product-content-wrap">
                    <div className="deals-countdown-wrap">
                      <Countdown targetDate="2026-08-30T23:59:59" />
                    </div>
                    <div className="deals-content">
                      <h2><a href="shop-product-right.html">Seeds of Change Organic Quinoa, Brown, &amp; Red Rice</a></h2>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div>
                        <span className="font-small text-muted">By <a href="vendor-details-1.html">NestFood</a></span>
                      </div>
                      <div className="product-card-bottom">
                        <div className="product-price">
                          <span>₹32.85</span>
                          <span className="old-price">₹33.8</span>
                        </div>
                        <div className="add-cart">
                          <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.1s' }}>
                  <div className="product-img-action-wrap">
                    <div className="product-img">
                      <a href="shop-product-right.html">
                        <img src="assets/imgs/banner/banner-6.png" alt="" />
                      </a>
                    </div>
                  </div>
                  <div className="product-content-wrap">
                    <div className="deals-countdown-wrap">
                      <Countdown targetDate="2026-08-10T20:59:59" />
                    </div>
                    <div className="deals-content">
                      <h2><a href="shop-product-right.html">Perdue Simply Smart Organics Gluten Free</a></h2>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div>
                        <span className="font-small text-muted">By <a href="vendor-details-1.html">Old El Paso</a></span>
                      </div>
                      <div className="product-card-bottom">
                        <div className="product-price">
                          <span>₹24.85</span>
                          <span className="old-price">₹26.8</span>
                        </div>
                        <div className="add-cart">
                          <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 d-none d-lg-block">
                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.2s' }}>
                  <div className="product-img-action-wrap">
                    <div className="product-img">
                      <a href="shop-product-right.html">
                        <img src="assets/imgs/banner/banner-7.png" alt="" />
                      </a>
                    </div>
                  </div>
                  <div className="product-content-wrap">
                    <div className="deals-countdown-wrap">
                      <Countdown targetDate="2026-07-15T20:59:59" />
                    </div>
                    <div className="deals-content">
                      <h2><a href="shop-product-right.html">Signature Wood-Fired Mushroom and Caramelized</a></h2>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '80%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (3.0)</span>
                      </div>
                      <div>
                        <span className="font-small text-muted">By <a href="vendor-details-1.html">Progresso</a></span>
                      </div>
                      <div className="product-card-bottom">
                        <div className="product-price">
                          <span>₹12.85</span>
                          <span className="old-price">₹13.8</span>
                        </div>
                        <div className="add-cart">
                          <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 d-none d-xl-block">
                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.3s', }}>
                  <div className="product-img-action-wrap">
                    <div className="product-img">
                      <a href="shop-product-right.html">
                        <img src="assets/imgs/banner/banner-8.png" alt="" />
                      </a>
                    </div>
                  </div>
                  <div className="product-content-wrap">
                    <div className="deals-countdown-wrap">
                      <Countdown targetDate="2027-01-30T00:59:59" />
                    </div>
                    <div className="deals-content">
                      <h2><a href="shop-product-right.html">Simply Lemonade with Raspberry Juice</a></h2>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '80%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (3.0)</span>
                      </div>
                      <div>
                        <span className="font-small text-muted">By <a href="vendor-details-1.html">Yoplait</a></span>
                      </div>
                      <div className="product-card-bottom">
                        <div className="product-price">
                          <span>₹15.85</span>
                          <span className="old-price">₹16.8</span>
                        </div>
                        <div className="add-cart">
                          <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionComment>

      <SectionComment start="Start Top Products" end="End Top Products">
        <section className="section-padding mb-30">
          <div className="container">
            <div className="row">
              <div className="col-xl-3 col-lg-4 col-md-6 mb-sm-5 mb-md-0 wow animate__animated animate__fadeInUp">
                <h4 className="section-title style-1 mb-30 animated animated">Top Selling</h4>
                <div className="product-list-small animated animated">
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-1.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Nestle Original Coffee-Mate Coffee Creamer</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-2.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Nestle Original Coffee-Mate Coffee Creamer</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-3.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Nestle Original Coffee-Mate Coffee Creamer</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 mb-md-0 wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.1s' }}>
                <h4 className="section-title style-1 mb-30 animated animated">Trending Products</h4>
                <div className="product-list-small animated animated">
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-4.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Organic Cage-Free Grade A Large Brown Eggs</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-5.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Seeds of Change Organic Quinoa, Brown, &amp; Red Rice</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-6.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Naturally Flavored Cinnamon Vanilla Light Roast Coffee</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 mb-sm-5 mb-md-0 d-none d-lg-block wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.2s' }}>
                <h4 className="section-title style-1 mb-30 animated animated">Recently added</h4>
                <div className="product-list-small animated animated">
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-7.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Pepperidge Farm Farmhouse Hearty White Bread</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-8.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Organic Frozen Triple Berry Blend</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-9.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Oroweat Country Buttermilk Bread</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
              <div className="col-xl-3 col-lg-4 col-md-6 mb-sm-5 mb-md-0 d-none d-xl-block wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.3s' }}>
                <h4 className="section-title style-1 mb-30 animated animated">Top Rated</h4>
                <div className="product-list-small animated animated">
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-10.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Foster Farms Takeout Crispy Classic Buffalo Wings</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-11.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">Angie’s Boomchickapop Sweet &amp; Salty Kettle Corn</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                  <article className="row align-items-center hover-up">
                    <figure className="col-md-4 mb-0">
                      <a href="shop-product-right.html"><img src="assets/imgs/shop/thumbnail-12.jpg" alt="" /></a>
                    </figure>
                    <div className="col-md-8 mb-0">
                      <h6>
                        <a href="shop-product-right.html">All Natural Italian-Style Chicken Meatballs</a>
                      </h6>
                      <div className="product-rate-cover">
                        <div className="product-rate d-inline-block">
                          <div className="product-rating" style={{ width: '90%' }}></div>
                        </div>
                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                      </div>
                      <div className="product-price">
                        <span>₹32.85</span>
                        <span className="old-price">₹33.8</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionComment>

      <SectionComment start="Start Featured Categories" end="End Featured Categories">
        <section className="featured-categories section-padding">
          <div className="container wow animate__animated animate__fadeIn">
            <div className="section-title">
              <div className="title">
                <h3>Featured Categories</h3>
                <ul className="list-inline nav nav-tabs links">
                  <li className="list-inline-item nav-item"><a className="nav-link active" href="shop-grid-right.html">Cake &amp; Milk</a></li>
                  <li className="list-inline-item nav-item"><a className="nav-link" href="shop-grid-right.html">Coffes &amp; Teas</a></li>
                  <li className="list-inline-item nav-item"><a className="nav-link" href="shop-grid-right.html">Pet Foods</a></li>
                  <li className="list-inline-item nav-item"><a className="nav-link" href="shop-grid-right.html">Vegetables</a></li>
                </ul>
              </div>
              <div className="slider-arrow slider-arrow-2 flex-right carausel-10-columns-arrow" id="carausel-10-columns-arrows">
                <span
                  className="slider-btn slider-prev slick-arrow"
                  onClick={() => Featured_Categories_sliderRef.current?.slickPrev()}
                >
                  <i className="fi-rs-arrow-small-left"></i>
                </span>
                <span
                  className="slider-btn slider-next slick-arrow"
                  onClick={() => Featured_Categories_sliderRef.current?.slickNext()}
                >
                  <i className="fi-rs-arrow-small-right"></i>
                </span>
              </div>
            </div>
            <div className="carausel-10-columns-cover position-relative">
              <Slider ref={Featured_Categories_sliderRef} {...Featured_Categories_Settings}>
                {Featured_Categories.map((item, index) => (
                  <div key={index}>
                    <div
                      className={"card-2 " + item.bg_c + " wow animate__animated animate__fadeInUp"}
                      style={{ animationDelay: item.animDelay, }}
                    >
                      <figure className="img-hover-scale overflow-hidden">
                        <a href="shop-grid-right.html" tabIndex={-1}>
                          <img src={item.image} alt="" />
                        </a>
                      </figure>
                      <h6>
                        <a href="shop-grid-right.html" tabIndex={-1}>{item.title}</a>
                      </h6>
                      <span>{item.items} items</span>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </section>
      </SectionComment>
    </>
  )
}

export default Home