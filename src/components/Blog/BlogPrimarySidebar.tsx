import { } from 'react';
import { Link } from 'react-router-dom';
import StickyBox from "react-sticky-box";


const BlogPrimarySidebar = () => {

    return (
        <>
            <StickyBox offsetTop={100} offsetBottom={50}>
                <div className="theiaStickySidebar">
                    <div className="widget-area">
                        <div className="sidebar-widget-2 widget_search mb-50">
                            <div className="search-form">
                                <form action="#">
                                    <input type="text" placeholder="Search…" />
                                    <button type="submit"><i className="fi-rs-search"></i></button>
                                </form>
                            </div>
                        </div>
                        <div className="sidebar-widget widget-category-2 mb-50">
                            <h5 className="section-title style-1 mb-30">Category</h5>
                            <ul>
                                <li>
                                    <Link to="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-1.svg" alt="" />Milks &amp; Dairies</Link><span className="count">0</span>
                                </li>
                                <li>
                                    <Link to="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-2.svg" alt="" />Clothing</Link><span className="count">0</span>
                                </li>
                                <li>
                                    <Link to="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-3.svg" alt="" />Pet Foods </Link><span className="count">8</span>
                                </li>
                                <li>
                                    <Link to="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-4.svg" alt="" />Baking material</Link><span className="count">0</span>
                                </li>
                                <li>
                                    <Link to="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-5.svg" alt="" />Fresh Fruit</Link><span className="count">0</span>
                                </li>
                            </ul>
                        </div>
                        {/* <!-- Product sidebar Widget --> */}
                        <div className="sidebar-widget product-sidebar mb-50 p-30 bg-grey border-radius-10">
                            <h5 className="section-title style-1 mb-30">Trending Now</h5>
                            <div className="single-post clearfix">
                                <div className="image">
                                    <img src="assets/imgs/shop/thumbnail-3.jpg" alt="#" />
                                </div>
                                <div className="content pt-10">
                                    <h5><Link to="shop-product-detail.html">Chen Cardigan</Link></h5>
                                    <p className="price mb-0 mt-5">$99.50</p>
                                    <div className="product-rate">
                                        <div className="product-rating" style={{ width: '90%' }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className="single-post clearfix">
                                <div className="image">
                                    <img src="assets/imgs/shop/thumbnail-4.jpg" alt="#" />
                                </div>
                                <div className="content pt-10">
                                    <h6><Link to="shop-product-detail.html">Chen Sweater</Link></h6>
                                    <p className="price mb-0 mt-5">$89.50</p>
                                    <div className="product-rate">
                                        <div className="product-rating" style={{ width: '80%' }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className="single-post clearfix">
                                <div className="image">
                                    <img src="assets/imgs/shop/thumbnail-5.jpg" alt="#" />
                                </div>
                                <div className="content pt-10">
                                    <h6><Link to="shop-product-detail.html">Colorful Jacket</Link></h6>
                                    <p className="price mb-0 mt-5">$25</p>
                                    <div className="product-rate">
                                        <div className="product-rating" style={{ width: '60%' }}></div>
                                    </div>
                                </div>
                            </div>
                            <div className="single-post clearfix">
                                <div className="image">
                                    <img src="assets/imgs/shop/thumbnail-6.jpg" alt="#" />
                                </div>
                                <div className="content pt-10">
                                    <h6><Link to="shop-product-detail.html">Lorem, ipsum</Link></h6>
                                    <p className="price mb-0 mt-5">$25</p>
                                    <div className="product-rate">
                                        <div className="product-rating" style={{ width: "60%" }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="sidebar-widget widget_instagram mb-50">
                            <h5 className="section-title style-1 mb-30">Gallery</h5>
                            <div className="instagram-gellay">
                                <ul className="insta-feed">
                                    <li>
                                        <Link to="#"><img className="border-radius-5" src="assets/imgs/shop/thumbnail-1.jpg" alt="" /></Link>
                                    </li>
                                    <li>
                                        <Link to="#"><img className="border-radius-5" src="assets/imgs/shop/thumbnail-2.jpg" alt="" /></Link>
                                    </li>
                                    <li>
                                        <Link to="#"><img className="border-radius-5" src="assets/imgs/shop/thumbnail-3.jpg" alt="" /></Link>
                                    </li>
                                    <li>
                                        <Link to="#"><img className="border-radius-5" src="assets/imgs/shop/thumbnail-4.jpg" alt="" /></Link>
                                    </li>
                                    <li>
                                        <Link to="#"><img className="border-radius-5" src="assets/imgs/shop/thumbnail-5.jpg" alt="" /></Link>
                                    </li>
                                    <li>
                                        <Link to="#"><img className="border-radius-5" src="assets/imgs/shop/thumbnail-6.jpg" alt="" /></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        {/* <!--Tags--> */}
                        <div className="sidebar-widget widget-tags mb-50 pb-10">
                            <h5 className="section-title style-1 mb-30">Popular Tags</h5>
                            <ul className="tags-list">
                                <li className="hover-up">
                                    <Link to="blog-category-grid.html">Cabbage<i className="fi-rs-cross ml-10"></i></Link>
                                </li>
                                <li className="hover-up">
                                    <Link to="blog-category-grid.html">Broccoli<i className="fi-rs-cross ml-10"></i></Link>
                                </li>
                                <li className="hover-up">
                                    <Link to="blog-category-grid.html">Smoothie<i className="fi-rs-cross ml-10"></i></Link>
                                </li>
                                <li className="hover-up">
                                    <Link to="blog-category-grid.html">Fruit<i className="fi-rs-cross ml-10"></i></Link>
                                </li>
                                <li className="hover-up mr-0">
                                    <Link to="blog-category-grid.html">Salad<i className="fi-rs-cross ml-10"></i></Link>
                                </li>
                                <li className="hover-up mr-0">
                                    <Link to="blog-category-grid.html">Appetizer<i className="fi-rs-cross ml-10"></i></Link>
                                </li>
                            </ul>
                        </div>
                        <div className="banner-img wow fadeIn mb-50 animated d-lg-block d-none animated">
                            <img src="assets/imgs/banner/banner-11.png" alt="" />
                            <div className="banner-text">
                                <span>Oganic</span>
                                <h4>Save 17% <br />on <span className="text-brand">Oganic</span><br />Juice</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </StickyBox>
        </>
    )
}

export default BlogPrimarySidebar
