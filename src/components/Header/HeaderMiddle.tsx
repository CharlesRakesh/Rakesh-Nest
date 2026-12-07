import { } from 'react';
import { Link } from 'react-router-dom';
import CategoryDropdown from './CategoryDropdown';
import LocationDropdown from './LocationDropdown';


const HeaderMiddle = () => {
    return (
        <>
            <div className="header-middle header-middle-ptb-1 d-none d-lg-block">
                <div className="container">
                    <div className="header-wrap">
                        <div className="logo logo-width-1">
                            <Link to="/"><img src="assets/imgs/theme/logo.svg" alt="logo" /></Link>
                        </div>
                        <div className="header-right">
                            <div className="search-style-2">
                                <form action="#" onSubmit={(e) => e.preventDefault()}>
                                    <CategoryDropdown
                                        onSelect={(category) => {
                                            console.log('Selected category:', category);
                                        }}
                                    />
                                    <input type="text" placeholder="Search for items..." style={{ maxWidth: '510px' }} />
                                </form>
                            </div>
                            <div className="header-action-right">
                                <div className="header-action-2">
                                    <div className="search-location">
                                        <form action="#" onSubmit={(e) => e.preventDefault()}>
                                            <LocationDropdown
                                                onSelect={(location) => {
                                                    console.log('Selected location:', location);
                                                }}
                                            />
                                        </form>
                                    </div>
                                    <div className="header-action-icon-2">
                                        <Link to="/shop-compare">
                                            <img className="svgInject" alt="Nest" src="assets/imgs/theme/icons/icon-compare.svg" />
                                            <span className="pro-count blue">3</span>
                                        </Link>
                                        <Link to="/shop-compare"><span className="lable ml-0">Compare</span></Link>
                                    </div>
                                    <div className="header-action-icon-2">
                                        <Link to="/shop-wishlist">
                                            <img className="svgInject" alt="Nest" src="assets/imgs/theme/icons/icon-heart.svg" />
                                            <span className="pro-count blue">6</span>
                                        </Link>
                                        <Link to="/shop-wishlist"><span className="lable">Wishlist</span></Link>
                                    </div>
                                    <div className="header-action-icon-2">
                                        <Link className="mini-cart-icon" to="/shop-cart">
                                            <img alt="Nest" src="assets/imgs/theme/icons/icon-cart.svg" />
                                            <span className="pro-count blue">2</span>
                                        </Link>
                                        <Link to="/shop-cart"><span className="lable">Cart</span></Link>
                                        <div className="cart-dropdown-wrap cart-dropdown-hm2">
                                            <ul>
                                                <li>
                                                    <div className="shopping-cart-img">
                                                        <Link to="shop-product-right.html"><img alt="Nest" src="assets/imgs/shop/thumbnail-3.jpg" /></Link>
                                                    </div>
                                                    <div className="shopping-cart-title">
                                                        <h4><Link to="shop-product-right.html">Daisy Casual Bag</Link></h4>
                                                        <h4><span>1 × </span>₹ 800.00</h4>
                                                    </div>
                                                    <div className="shopping-cart-delete">
                                                        <Link to="#"><i className="fi-rs-cross-small"></i></Link>
                                                    </div>
                                                </li>
                                                <li>
                                                    <div className="shopping-cart-img">
                                                        <Link to="shop-product-right.html"><img alt="Nest" src="assets/imgs/shop/thumbnail-2.jpg" /></Link>
                                                    </div>
                                                    <div className="shopping-cart-title">
                                                        <h4><Link to="shop-product-right.html">Corduroy Shirts</Link></h4>
                                                        <h4><span>1 × </span>₹ 3200.00</h4>
                                                    </div>
                                                    <div className="shopping-cart-delete">
                                                        <Link to="#"><i className="fi-rs-cross-small"></i></Link>
                                                    </div>
                                                </li>
                                            </ul>
                                            <div className="shopping-cart-footer">
                                                <div className="shopping-cart-total">
                                                    <h4>Total <span>₹ 4000.00</span></h4>
                                                </div>
                                                <div className="shopping-cart-button">
                                                    <Link to="/shop-cart" className="outline">View cart</Link>
                                                    <Link to="/shop-checkout">Checkout</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="header-action-icon-2">
                                        <Link to="/page-account">
                                            <img className="svgInject" alt="Nest" src="assets/imgs/theme/icons/icon-user.svg" />
                                        </Link>
                                        <Link to="/page-account"><span className="lable ml-0">Account</span></Link>
                                        <div className="cart-dropdown-wrap cart-dropdown-hm2 account-dropdown">
                                            <ul>
                                                <li><Link to="/page-account" state={{ activeTab: "account-detail" }}><i className="fi fi-rs-user mr-10"></i>Account Details</Link></li>
                                                <li><Link to="/page-account" state={{ activeTab: "track-orders" }}><i className="fi fi-rs-location-alt mr-10"></i>Order Tracking</Link></li>
                                                <li><Link to="/page-account" state={{ activeTab: "dashboard" }}><i className="fi fi-rs-label mr-10"></i>My Voucher</Link></li>
                                                <li><Link to="/shop-wishlist"><i className="fi fi-rs-heart mr-10"></i>My Wishlist</Link></li>
                                                <li><Link to="/page-account" state={{ activeTab: "dashboard" }}><i className="fi fi-rs-settings-sliders mr-10"></i>Setting</Link></li>
                                                <li><Link to="/page-login"><i className="fi fi-rs-sign-out mr-10"></i>Sign out</Link></li>
                                            </ul>
                                        </div>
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

export default HeaderMiddle