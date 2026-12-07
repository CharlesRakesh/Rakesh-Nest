import { useRef } from "react";
import SliderLib from "react-slick";


const Slider = (SliderLib as any).default ?? SliderLib;

const FeaturedProducts = [
    {
        title: "Seeds of Change Organic Quinoa, Brown",
        default_img: "assets/imgs/shop/product-1-1.jpg",
        hover_img: "assets/imgs/shop/product-1-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 15%",
        sale_class: "hot",
    },
    {
        title: "All Natural Italian-Style Chicken Meatballs",
        default_img: "assets/imgs/shop/product-5-1.jpg",
        hover_img: "assets/imgs/shop/product-5-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 35%",
        sale_class: "new",
    },
    {
        title: "Angie’s Boomchickapop Sweet and womnies",
        default_img: "assets/imgs/shop/product-2-1.jpg",
        hover_img: "assets/imgs/shop/product-2-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Sale",
        sale_class: "sale",
    },
    {
        title: "Foster Farms Takeout Crispy Classic",
        default_img: "assets/imgs/shop/product-3-1.jpg",
        hover_img: "assets/imgs/shop/product-3-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Best sale",
        sale_class: "best",
    },
    {
        title: "Blue Diamond Almonds Lightly Salted",
        default_img: "assets/imgs/shop/product-4-1.jpg",
        hover_img: "assets/imgs/shop/product-4-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 15%",
        sale_class: "hot",
    },
];

const PopularProducts = [
    {
        title: "Canada Dry Ginger Ale – 2 L Bottle",
        default_img: "assets/imgs/shop/product-10-1.jpg",
        hover_img: "assets/imgs/shop/product-10-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 15%",
        sale_class: "hot",
    },
    {
        title: "Encore Seafoods Stuffed Alaskan",
        default_img: "assets/imgs/shop/product-15-1.jpg",
        hover_img: "assets/imgs/shop/product-15-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 35%",
        sale_class: "new",
    },
    {
        title: "Gorton’s Beer Battered Fish",
        default_img: "assets/imgs/shop/product-12-1.jpg",
        hover_img: "assets/imgs/shop/product-12-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Sale",
        sale_class: "sale",
    },
    {
        title: "Haagen-Dazs Caramel Cone Ice",
        default_img: "assets/imgs/shop/product-13-1.jpg",
        hover_img: "assets/imgs/shop/product-13-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Best sale",
        sale_class: "best",
    },
    {
        title: "Italian-Style Chicken Meatball",
        default_img: "assets/imgs/shop/product-14-1.jpg",
        hover_img: "assets/imgs/shop/product-14-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 15%",
        sale_class: "hot",
    },
];

const NewProducts = [
    {
        title: "Perdue Simply Smart Organics Gluten Free",
        default_img: "assets/imgs/shop/product-7-1.jpg",
        hover_img: "assets/imgs/shop/product-7-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 15%",
        sale_class: "hot",
    },
    {
        title: "Seeds of Change Organic Quinoa",
        default_img: "assets/imgs/shop/product-8-1.jpg",
        hover_img: "assets/imgs/shop/product-8-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 35%",
        sale_class: "new",
    },
    {
        title: "Signature Wood-Fired Mushroom",
        default_img: "assets/imgs/shop/product-9-1.jpg",
        hover_img: "assets/imgs/shop/product-9-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Sale",
        sale_class: "sale",
    },
    {
        title: "Simply Lemonade with Raspberry Juice",
        default_img: "assets/imgs/shop/product-13-1.jpg",
        hover_img: "assets/imgs/shop/product-13-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Best sale",
        sale_class: "best",
    },
    {
        title: "Organic Quinoa, Brown, & Red Rice",
        default_img: "assets/imgs/shop/product-14-1.jpg",
        hover_img: "assets/imgs/shop/product-14-2.jpg",
        sale_price: "₹238.85 ",
        regular_price: "₹245.8",
        sale: "Save 15%",
        sale_class: "hot",
    },
];

const ProductsSales = () => {

    const sliderRef = useRef<any>(null);
    const sliderRef_two = useRef<any>(null);
    const sliderRef_three = useRef<any>(null);

    const settings = {
        dots: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        arrows: false, // disable react-slick arrows

        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    return (
        <>
            <section className="section-padding pb-5">
                <div className="container">
                    <div className="section-title wow animate__animated animate__fadeIn animated" style={{ visibility: 'visible', animationName: 'fadeIn' }}>
                        <h3 className="">Daily Best Sells</h3>
                        <ul className="nav nav-tabs links" id="myTab-2" role="tablist">
                            <li className="nav-item" role="presentation">
                                <button className="nav-link active" id="nav-tab-one-1" data-bs-toggle="tab" data-bs-target="#tab-one-1" type="button" role="tab" aria-controls="tab-one" aria-selected="true">Featured</button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" id="nav-tab-two-1" data-bs-toggle="tab" data-bs-target="#tab-two-1" type="button" role="tab" aria-controls="tab-two" aria-selected="false">Popular</button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button className="nav-link" id="nav-tab-three-1" data-bs-toggle="tab" data-bs-target="#tab-three-1 " type="button" role="tab" aria-controls="tab-three" aria-selected="false">New added</button>
                            </li>
                        </ul>
                    </div>
                    <div className="row">
                        <div className="col-lg-3 d-none d-lg-flex wow animate__animated animate__fadeIn animated" style={{ visibility: 'visible', animationName: 'fadeIn' }}>
                            <div className="banner-img style-2">
                                <div className="banner-text">
                                    <h2 className="mb-100">Bring nature into your home</h2>
                                    <a href="shop-grid-right.html" className="btn btn-xs">Shop Now <i className="fi-rs-arrow-small-right"></i></a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-9 col-md-12 wow animate__animated animate__fadeIn animated" data-wow-delay=".4s" style={{ visibility: 'visible', animationDelay: '0.4s', animationName: 'fadeIn' }}>
                            <div className="tab-content" id="myTabContent-1">
                                <div className="tab-pane fade active show" id="tab-one-1" role="tabpanel" aria-labelledby="tab-one-1">
                                    <div className="carausel-4-columns-cover arrow-center position-relative">
                                        <div className="slider-arrow slider-arrow-2 carausel-4-columns-arrow" id="carausel-4-columns-arrows">
                                            <span className="slider-btn slider-prev slick-arrow" onClick={() => sliderRef.current?.slickPrev()}>
                                                <i className="fi-rs-arrow-small-left"></i>
                                            </span>
                                            <span className="slider-btn slider-next slick-arrow" onClick={() => sliderRef.current?.slickNext()}>
                                                <i className="fi-rs-arrow-small-right"></i>
                                            </span>
                                        </div>
                                        <div className="carausel-4-columns carausel-arrow-center slick-initialized slick-slider" id="carausel-4-columns">
                                            <Slider ref={sliderRef} {...settings}>
                                                {FeaturedProducts.map((item, index) => (
                                                    <div key={index}>
                                                        <div className="product-cart-wrap slick-slide slick-cloned" data-slick-index="-4" id="" aria-hidden="true" tabIndex={-1} style={{ width: '278px' }}>
                                                            <div className="product-img-action-wrap">
                                                                <div className="product-img product-img-zoom">
                                                                    <a href="shop-product-right.html" tabIndex={-1}>
                                                                        <img className="default-img" src={item.default_img} alt="" />
                                                                        <img className="hover-img" src={item.hover_img} alt="" />
                                                                    </a>
                                                                </div>
                                                                <div className="product-action-1">
                                                                    <a aria-label="Quick view" className="action-btn small hover-up" data-bs-toggle="modal" data-bs-target="#quickViewModal" tabIndex={-1}> <i className="fi-rs-eye"></i></a>
                                                                    <a aria-label="Add To Wishlist" className="action-btn small hover-up" href="shop-wishlist.html" tabIndex={-1}><i className="fi-rs-heart"></i></a>
                                                                    <a aria-label="Compare" className="action-btn small hover-up" href="shop-compare.html" tabIndex={-1}><i className="fi-rs-shuffle"></i></a>
                                                                </div>
                                                                <div className="product-badges product-badges-position product-badges-mrg">
                                                                    <span className={item.sale_class}>{item.sale}</span>
                                                                </div>
                                                            </div>
                                                            <div className="product-content-wrap">
                                                                <div className="product-category">
                                                                    <a href="shop-grid-right.html" tabIndex={-1}>Hodo Foods</a>
                                                                </div>
                                                                <h2><a href="shop-product-right.html" tabIndex={-1}>{item.title}</a></h2>
                                                                <div className="product-rate d-inline-block">
                                                                    <div className="product-rating" style={{ width: '80%' }}></div>
                                                                </div>
                                                                <div className="product-price mt-10">
                                                                    <span>{item.sale_price} </span>
                                                                    <span className="old-price">{item.regular_price}</span>
                                                                </div>
                                                                <div className="sold mt-15 mb-15">
                                                                    <div className="progress mb-5">
                                                                        <div className="progress-bar" role="progressbar" style={{ width: '50%' }} aria-valuemin={0} aria-valuemax={100}></div>
                                                                    </div>
                                                                    <span className="font-xs text-heading"> Sold: 90/120</span>
                                                                </div>
                                                                <a href="shop-cart.html" className="btn w-100 hover-up" tabIndex={-1}><i className="fi-rs-shopping-cart mr-5"></i>Add To Cart</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </Slider>
                                            {/* <!--End product Wrap--> */}
                                        </div>
                                    </div>
                                </div>
                                {/* <!--End tab-pane--> */}
                                <div className="tab-pane fade" id="tab-two-1" role="tabpanel" aria-labelledby="tab-two-1">
                                    <div className="carausel-4-columns-cover arrow-center position-relative">
                                        <div className="slider-arrow slider-arrow-2 carausel-4-columns-arrow" id="carausel-4-columns-2-arrows">
                                            <span className="slider-btn slider-prev slick-arrow" onClick={() => sliderRef_two.current?.slickPrev()}>
                                                <i className="fi-rs-arrow-small-left"></i>
                                            </span>
                                            <span className="slider-btn slider-next slick-arrow" onClick={() => sliderRef_two.current?.slickNext()}>
                                                <i className="fi-rs-arrow-small-right"></i>
                                            </span>
                                        </div>
                                        <div className="carausel-4-columns carausel-arrow-center slick-initialized slick-slider" id="carausel-4-columns-2">
                                            <Slider ref={sliderRef_two} {...settings}>
                                                {PopularProducts.map((item, index) => (
                                                    <div key={index}>
                                                        <div className="product-cart-wrap slick-slide slick-cloned" data-slick-index="-4" id="" aria-hidden="true" tabIndex={-1} style={{ width: '278px' }}>
                                                            <div className="product-img-action-wrap">
                                                                <div className="product-img product-img-zoom">
                                                                    <a href="shop-product-right.html" tabIndex={-1}>
                                                                        <img className="default-img" src={item.default_img} alt="" />
                                                                        <img className="hover-img" src={item.hover_img} alt="" />
                                                                    </a>
                                                                </div>
                                                                <div className="product-action-1">
                                                                    <a aria-label="Quick view" className="action-btn small hover-up" data-bs-toggle="modal" data-bs-target="#quickViewModal" tabIndex={-1}> <i className="fi-rs-eye"></i></a>
                                                                    <a aria-label="Add To Wishlist" className="action-btn small hover-up" href="shop-wishlist.html" tabIndex={-1}><i className="fi-rs-heart"></i></a>
                                                                    <a aria-label="Compare" className="action-btn small hover-up" href="shop-compare.html" tabIndex={-1}><i className="fi-rs-shuffle"></i></a>
                                                                </div>
                                                                <div className="product-badges product-badges-position product-badges-mrg">
                                                                    <span className={item.sale_class}>{item.sale}</span>
                                                                </div>
                                                            </div>
                                                            <div className="product-content-wrap">
                                                                <div className="product-category">
                                                                    <a href="shop-grid-right.html" tabIndex={-1}>Hodo Foods</a>
                                                                </div>
                                                                <h2><a href="shop-product-right.html" tabIndex={-1}>{item.title}</a></h2>
                                                                <div className="product-rate d-inline-block">
                                                                    <div className="product-rating" style={{ width: '80%' }}></div>
                                                                </div>
                                                                <div className="product-price mt-10">
                                                                    <span>{item.sale_price} </span>
                                                                    <span className="old-price">{item.regular_price}</span>
                                                                </div>
                                                                <div className="sold mt-15 mb-15">
                                                                    <div className="progress mb-5">
                                                                        <div className="progress-bar" role="progressbar" style={{ width: '50%' }} aria-valuemin={0} aria-valuemax={100}></div>
                                                                    </div>
                                                                    <span className="font-xs text-heading"> Sold: 90/120</span>
                                                                </div>
                                                                <a href="shop-cart.html" className="btn w-100 hover-up" tabIndex={-1}><i className="fi-rs-shopping-cart mr-5"></i>Add To Cart</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </Slider>
                                            {/* <!--End product Wrap--> */}
                                        </div>
                                    </div>
                                </div>
                                {/* <!--End tab-pane--> */}
                                <div className="tab-pane fade" id="tab-three-1" role="tabpanel" aria-labelledby="tab-three-1">
                                    <div className="carausel-4-columns-cover arrow-center position-relative">
                                        <div className="slider-arrow slider-arrow-2 carausel-4-columns-arrow" id="carausel-4-columns-2-arrows">
                                            <span className="slider-btn slider-prev slick-arrow" onClick={() => sliderRef_three.current?.slickPrev()}>
                                                <i className="fi-rs-arrow-small-left"></i>
                                            </span>
                                            <span className="slider-btn slider-next slick-arrow" onClick={() => sliderRef_three.current?.slickNext()}>
                                                <i className="fi-rs-arrow-small-right"></i>
                                            </span>
                                        </div>
                                        <div className="carausel-4-columns carausel-arrow-center slick-initialized slick-slider" id="carausel-4-columns-3">
                                            <Slider ref={sliderRef_three} {...settings}>
                                                {NewProducts.map((item, index) => (
                                                    <div key={index}>
                                                        <div className="product-cart-wrap slick-slide slick-cloned" data-slick-index="-4" id="" aria-hidden="true" tabIndex={-1} style={{ width: '278px' }}>
                                                            <div className="product-img-action-wrap">
                                                                <div className="product-img product-img-zoom">
                                                                    <a href="shop-product-right.html" tabIndex={-1}>
                                                                        <img className="default-img" src={item.default_img} alt="" />
                                                                        <img className="hover-img" src={item.hover_img} alt="" />
                                                                    </a>
                                                                </div>
                                                                <div className="product-action-1">
                                                                    <a aria-label="Quick view" className="action-btn small hover-up" data-bs-toggle="modal" data-bs-target="#quickViewModal" tabIndex={-1}> <i className="fi-rs-eye"></i></a>
                                                                    <a aria-label="Add To Wishlist" className="action-btn small hover-up" href="shop-wishlist.html" tabIndex={-1}><i className="fi-rs-heart"></i></a>
                                                                    <a aria-label="Compare" className="action-btn small hover-up" href="shop-compare.html" tabIndex={-1}><i className="fi-rs-shuffle"></i></a>
                                                                </div>
                                                                <div className="product-badges product-badges-position product-badges-mrg">
                                                                    <span className={item.sale_class}>{item.sale}</span>
                                                                </div>
                                                            </div>
                                                            <div className="product-content-wrap">
                                                                <div className="product-category">
                                                                    <a href="shop-grid-right.html" tabIndex={-1}>Hodo Foods</a>
                                                                </div>
                                                                <h2><a href="shop-product-right.html" tabIndex={-1}>{item.title}</a></h2>
                                                                <div className="product-rate d-inline-block">
                                                                    <div className="product-rating" style={{ width: '80%' }}></div>
                                                                </div>
                                                                <div className="product-price mt-10">
                                                                    <span>{item.sale_price} </span>
                                                                    <span className="old-price">{item.regular_price}</span>
                                                                </div>
                                                                <div className="sold mt-15 mb-15">
                                                                    <div className="progress mb-5">
                                                                        <div className="progress-bar" role="progressbar" style={{ width: '50%' }} aria-valuemin={0} aria-valuemax={100}></div>
                                                                    </div>
                                                                    <span className="font-xs text-heading"> Sold: 90/120</span>
                                                                </div>
                                                                <a href="shop-cart.html" className="btn w-100 hover-up" tabIndex={-1}><i className="fi-rs-shopping-cart mr-5"></i>Add To Cart</a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </Slider>
                                            {/* <!--End product Wrap--> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* <!--End tab-content--> */}
                        </div>
                        {/* <!--End Col-lg-9--> */}
                    </div>
                </div>
            </section>
        </>
    )
}

export default ProductsSales
