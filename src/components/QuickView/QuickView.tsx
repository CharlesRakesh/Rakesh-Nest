import { useEffect, useRef, useState } from "react";
import { Link } from 'react-router-dom';
import SliderLib from "react-slick";
import ImageZoom from "../../components/ImageZoom/ImageZoom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { increaseQuantity, decreaseQuantity } from "../../store/slices/quickViewSlice";


const Slider = (SliderLib as any).default ?? SliderLib;

const Product_Carousel = [
    {
        product_image: "assets/imgs/shop/product-16-6.jpg",
        thumbnail_image: "assets/imgs/shop/thumbnail-8.jpg",
    },
    {
        product_image: "assets/imgs/shop/product-16-7.jpg",
        thumbnail_image: "assets/imgs/shop/thumbnail-9.jpg",
    },
    {
        product_image: "assets/imgs/shop/product-16-2.jpg",
        thumbnail_image: "assets/imgs/shop/thumbnail-3.jpg",
    },
    {
        product_image: "assets/imgs/shop/product-16-1.jpg",
        thumbnail_image: "assets/imgs/shop/thumbnail-4.jpg",
    },
    {
        product_image: "assets/imgs/shop/product-16-3.jpg",
        thumbnail_image: "assets/imgs/shop/thumbnail-5.jpg",
    },
    {
        product_image: "assets/imgs/shop/product-16-4.jpg",
        thumbnail_image: "assets/imgs/shop/thumbnail-6.jpg",
    },
    {
        product_image: "assets/imgs/shop/product-16-5.jpg",
        thumbnail_image: "assets/imgs/shop/thumbnail-7.jpg",
    },
]


const QuickView = () => {

    const Product_Slider = useRef<any>(null);
    const Thumbnail_Slider = useRef<any>(null);

    // react-slick asNavFor needs live Slider instances, which aren't serializable —
    // these intentionally stay as local component state rather than moving to Redux.
    const [nav1, setNav1] = useState<any>(null);
    const [nav2, setNav2] = useState<any>(null);

    const quantity = useAppSelector((state) => state.quickView.quantity);
    const dispatch = useAppDispatch();

    const handleIncrease = () => {
        dispatch(increaseQuantity());
    };

    const handleDecrease = () => {
        dispatch(decreaseQuantity());
    };

    useEffect(() => {
        setNav1(Product_Slider.current);
        setNav2(Thumbnail_Slider.current);
    }, []);

    const Product_Settings = {
        asNavFor: nav2,
        dots: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        arrows: false, // disable react-slick arrows

        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 1,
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

    const Thumbnail_Settings = {
        asNavFor: nav1,
        dots: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 4,
        slidesToScroll: 1,
        swipeToSlide: true,
        focusOnSelect: true,
        autoplay: false,
        arrows: false, // disable react-slick arrows
        variableWidth: true,

        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 4,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 4,
                },
            },
        ],
    };

    return (
        <>
            <div className="quickViewModal modal fade custom-modal" id="quickViewModal" tabIndex={-1} aria-labelledby="quickViewModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        <div className="modal-body">
                            <div className="row">
                                <div className="col-md-6 col-sm-12 col-xs-12 mb-md-0 mb-sm-5">
                                    <div className="detail-gallery">
                                        <span className="zoom-icon"><i className="fi-rs-search"></i></span>
                                        {/* <!-- MAIN SLIDES --> */}
                                        <Slider ref={Product_Slider} {...Product_Settings} className="product-image-slider">
                                            {Product_Carousel.map((item, index) => (
                                                <figure key={index} className="border-radius-10">
                                                    <ImageZoom src={item.product_image} alt="product image" />
                                                </figure>
                                            ))}
                                        </Slider>
                                        {/* <!-- THUMBNAILS --> */}
                                        <div className="slider-nav-thumbnails mx-auto">
                                            <button type="button" className="slick-prev slick-arrow" onClick={() => Thumbnail_Slider.current?.slickPrev()}>
                                                <i className="fi-rs-arrow-small-left"></i>
                                            </button>
                                            <Slider ref={Thumbnail_Slider} {...Thumbnail_Settings}>
                                                {Product_Carousel.map((item, index) => (
                                                    <div key={index} style={{ width: '79px', height: '79px' }}>
                                                        <img src={item.thumbnail_image} alt="thumbnail image" />
                                                    </div>
                                                ))}
                                            </Slider>
                                            <button type="button" className="slick-next slick-arrow" onClick={() => Thumbnail_Slider.current?.slickNext()}>
                                                <i className="fi-rs-arrow-small-right"></i>
                                            </button>
                                        </div>
                                    </div>
                                    {/* <!-- End Gallery --> */}
                                </div>
                                <div className="col-md-6 col-sm-12 col-xs-12">
                                    <div className="detail-info pr-30 pl-30">
                                        <span className="stock-status out-stock"> Sale Off </span>
                                        <h3 className="title-detail">Seeds of Change Organic Quinoa, Brown</h3>
                                        <div className="product-detail-rating">
                                            <div className="product-rate-cover text-end">
                                                <div className="product-rate d-inline-block">
                                                    <div className="product-rating" style={{ width: '90%' }}></div>
                                                </div>
                                                <span className="font-small ml-5 text-muted"> (32 reviews)</span>
                                            </div>
                                        </div>
                                        <div className="clearfix product-price-cover">
                                            <div className="product-price primary-color float-left">
                                                <span className="current-price text-brand">₹38</span>
                                                <span>
                                                    <span className="save-price font-md color3 ml-15">26% Off</span>
                                                    <span className="old-price font-md ml-15">₹52</span>
                                                </span>
                                            </div>
                                        </div>
                                        <div className="detail-extralink mb-30">
                                            <div className="detail-qty border radius">
                                                <a
                                                    role="button"
                                                    tabIndex={0}
                                                    className="qty-down"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleDecrease();
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === "Enter" || e.key === " ") {
                                                            e.preventDefault();
                                                            handleDecrease();
                                                        }
                                                    }}
                                                >
                                                    <i className="fi-rs-angle-small-down"></i>
                                                </a>
                                                <span className="qty-val">{quantity}</span>
                                                <a
                                                    className="qty-up"
                                                    role="button"
                                                    tabIndex={0}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleIncrease();
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === "Enter" || e.key === " ") {
                                                            e.preventDefault();
                                                            handleIncrease();
                                                        }
                                                    }}
                                                >
                                                    <i className="fi-rs-angle-small-up"></i>
                                                </a>
                                            </div>
                                            <div className="product-extra-link2">
                                                <button type="submit" className="button button-add-to-cart"><i className="fi-rs-shopping-cart"></i>Add to cart</button>
                                            </div>
                                        </div>
                                        <div className="font-xs">
                                            <ul className="mr-50 float-start">
                                                <li className="mb-5">Type: <span className="text-brand">Organic</span></li>
                                                <li className="mb-5">MFG:<span className="text-brand"> Jun 4.2024</span></li>
                                                <li>LIFE: <span className="text-brand">70 days</span></li>
                                            </ul>
                                            <ul className="float-start">
                                                <li className="mb-5">SKU: <span className="text-brand">FWM15VKT</span></li>
                                                <li className="mb-5">Tags: <Link to="#" rel="tag">Snack</Link>, <Link to="#" rel="tag">Organic</Link>, <Link to="#" rel="tag">Brown</Link></li>
                                                <li>Stock:<span className="in-stock text-brand ml-5">8 Items In Stock</span></li>
                                            </ul>
                                        </div>
                                    </div>
                                    {/* <!-- Detail Info --> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default QuickView