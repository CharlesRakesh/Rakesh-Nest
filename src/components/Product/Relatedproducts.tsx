import { } from 'react';
import { Link } from 'react-router-dom';


const Relatedproducts = () => {
    return (
        <>
            <div className="col-12">
                <h2 className="section-title style-1 mb-30">Related products</h2>
            </div>
            <div className="col-12">
                <div className="row related-products">
                    <div className="col-lg-3 col-md-4 col-12 col-sm-6">
                        <div className="product-cart-wrap hover-up">
                            <div className="product-img-action-wrap">
                                <div className="product-img product-img-zoom">
                                    <Link to="shop-product-right.html">
                                        <img className="default-img" src="assets/imgs/shop/product-2-1.jpg" alt="" />
                                        <img className="hover-img" src="assets/imgs/shop/product-2-2.jpg" alt="" />
                                    </Link>
                                </div>
                                <div className="product-action-1">
                                    <Link aria-label="Quick view" className="action-btn small hover-up" data-bs-toggle="modal" data-bs-target="#quickViewModal" to="#quickViewModal"><i className="fi-rs-eye"></i></Link>
                                    <Link aria-label="Add To Wishlist" className="action-btn small hover-up" to="shop-wishlist.html"><i className="fi-rs-heart"></i></Link>
                                    <Link aria-label="Compare" className="action-btn small hover-up" to="shop-compare.html"><i className="fi-rs-shuffle"></i></Link>
                                </div>
                                <div className="product-badges product-badges-position product-badges-mrg">
                                    <span className="hot">Hot</span>
                                </div>
                            </div>
                            <div className="product-content-wrap">
                                <div className="product-category">
                                    <Link to="shop-grid-right.html">Hodo Foods</Link>
                                </div>
                                <h2><Link to="shop-product-right.html">Ulstra Bass Headphone</Link></h2>
                                <div className="product-rate-cover">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{ width: '75%' }}></div>
                                    </div>
                                    <span className="font-small ml-5 text-muted"> (3.5)</span>
                                </div>
                                <div className="product-card-bottom mt-5">
                                    <div className="product-price">
                                        <span>₹238.85</span>
                                        <span className="old-price">₹245.8</span>
                                    </div>
                                    <div className="add-cart">
                                        <a className="add" role="button"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-4 col-12 col-sm-6">
                        <div className="product-cart-wrap hover-up">
                            <div className="product-img-action-wrap">
                                <div className="product-img product-img-zoom">
                                    <Link to="shop-product-right.html">
                                        <img className="default-img" src="assets/imgs/shop/product-3-1.jpg" alt="" />
                                        <img className="hover-img" src="assets/imgs/shop/product-3-2.jpg" alt="" />
                                    </Link>
                                </div>
                                <div className="product-action-1">
                                    <Link aria-label="Quick view" className="action-btn small hover-up" data-bs-toggle="modal" data-bs-target="#quickViewModal" to="#quickViewModal"><i className="fi-rs-eye"></i></Link>
                                    <Link aria-label="Add To Wishlist" className="action-btn small hover-up" to="shop-wishlist.html"><i className="fi-rs-heart"></i></Link>
                                    <Link aria-label="Compare" className="action-btn small hover-up" to="shop-compare.html"><i className="fi-rs-shuffle"></i></Link>
                                </div>
                                <div className="product-badges product-badges-position product-badges-mrg">
                                    <span className="sale">-12%</span>
                                </div>
                            </div>
                            <div className="product-content-wrap">
                                <div className="product-category">
                                    <Link to="shop-grid-right.html">Snack</Link>
                                </div>
                                <h2><Link to="shop-product-right.html">Smart Bluetooth Speaker</Link></h2>
                                <div className="product-rate-cover">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{ width: '85%' }}></div>
                                    </div>
                                    <span className="font-small ml-5 text-muted"> (4.0)</span>
                                </div>
                                <div className="product-card-bottom mt-5">
                                    <div className="product-price">
                                        <span>₹138.85</span>
                                        <span className="old-price">₹145.8</span>
                                    </div>
                                    <div className="add-cart">
                                        <a className="add" role="button"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-4 col-12 col-sm-6">
                        <div className="product-cart-wrap hover-up">
                            <div className="product-img-action-wrap">
                                <div className="product-img product-img-zoom">
                                    <Link to="shop-product-right.html">
                                        <img className="default-img" src="assets/imgs/shop/product-4-1.jpg" alt="" />
                                        <img className="hover-img" src="assets/imgs/shop/product-4-2.jpg" alt="" />
                                    </Link>
                                </div>
                                <div className="product-action-1">
                                    <Link aria-label="Quick view" className="action-btn small hover-up" data-bs-toggle="modal" data-bs-target="#quickViewModal" to="#quickViewModal"><i className="fi-rs-eye"></i></Link>
                                    <Link aria-label="Add To Wishlist" className="action-btn small hover-up" to="shop-wishlist.html"><i className="fi-rs-heart"></i></Link>
                                    <Link aria-label="Compare" className="action-btn small hover-up" to="shop-compare.html"><i className="fi-rs-shuffle"></i></Link>
                                </div>
                                <div className="product-badges product-badges-position product-badges-mrg">
                                    <span className="new">New</span>
                                </div>
                            </div>
                            <div className="product-content-wrap">
                                <div className="product-category">
                                    <Link to="shop-grid-right.html">Vegetables</Link>
                                </div>
                                <h2><Link to="shop-product-right.html">HomeSpeak 12UEA Goole</Link></h2>
                                <div className="product-rate-cover">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{ width: '85%' }}></div>
                                    </div>
                                    <span className="font-small ml-5 text-muted"> (4.0)</span>
                                </div>
                                <div className="product-card-bottom mt-5">
                                    <div className="product-price">
                                        <span>₹17.85</span>
                                        <span className="old-price">₹19.8</span>
                                    </div>
                                    <div className="add-cart">
                                        <a className="add" role="button"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-4 col-12 col-sm-6 d-lg-block d-none">
                        <div className="product-cart-wrap hover-up mb-0">
                            <div className="product-img-action-wrap">
                                <div className="product-img product-img-zoom">
                                    <Link to="shop-product-right.html">
                                        <img className="default-img" src="assets/imgs/shop/product-5-1.jpg" alt="" />
                                        <img className="hover-img" src="assets/imgs/shop/product-5-2.jpg" alt="" />
                                    </Link>
                                </div>
                                <div className="product-action-1">
                                    <Link aria-label="Quick view" className="action-btn small hover-up" data-bs-toggle="modal" data-bs-target="#quickViewModal" to="#quickViewModal"><i className="fi-rs-eye"></i></Link>
                                    <Link aria-label="Add To Wishlist" className="action-btn small hover-up" to="shop-wishlist.html"><i className="fi-rs-heart"></i></Link>
                                    <Link aria-label="Compare" className="action-btn small hover-up" to="shop-compare.html"><i className="fi-rs-shuffle"></i></Link>
                                </div>
                                <div className="product-badges product-badges-position product-badges-mrg">
                                    <span className="hot">Hot</span>
                                </div>
                            </div>
                            <div className="product-content-wrap">
                                <div className="product-category">
                                    <Link to="shop-grid-right.html">Pet Foods</Link>
                                </div>
                                <h2><Link to="shop-product-right.html">Dadua Camera 4K 2024EF</Link></h2>
                                <div className="product-rate-cover">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{ width: '85%' }}></div>
                                    </div>
                                    <span className="font-small ml-5 text-muted"> (4.0)</span>
                                </div>
                                <div className="product-card-bottom mt-5">
                                    <div className="product-price">
                                        <span>₹23.85</span>
                                        <span className="old-price">₹25.8</span>
                                    </div>
                                    <div className="add-cart">
                                        <a className="add" role="button"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Relatedproducts
