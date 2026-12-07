import { useState, useRef, useEffect } from 'react';
import { useStickyHeader, useCategoryToggle, useMoreCategories } from '../../hooks';
import { Link } from 'react-router-dom';


interface CategoryItem {
    category_image: string;
    category_name: string;
    category_link: string;
}

// All categories in one place. The first DEFAULT_VISIBLE_COUNT show by
// default; anything after that only appears once "Show more..." is clicked.
const CATEGORIES: CategoryItem[] = [
    {
        category_image: 'assets/imgs/theme/icons/category-1.svg',
        category_name: 'Groceries & Essentials',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-2.svg',
        category_name: 'Cold Drinks & Juices',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-3.svg',
        category_name: 'Clothing & Fashion',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-4.svg',
        category_name: 'Pet Food & Supplies',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-5.svg',
        category_name: 'Packaged Fast Foods',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-6.svg',
        category_name: 'Milk & Dairy',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-7.svg',
        category_name: 'Fresh Fruits',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-8.svg',
        category_name: 'Fresh Vegetables',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-9.svg',
        category_name: 'Snacks & Food',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-10.svg',
        category_name: 'Fish & Seafood',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/icon-1.svg',
        category_name: 'Deals & Offers',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-12.svg',
        category_name: 'Chocolates & Sweets',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-13.svg',
        category_name: 'Household & Cleaning',
        category_link: '/ab',
    },
    {
        category_image: 'assets/imgs/theme/icons/category-11.svg',
        category_name: 'Dairy Products',
        category_link: '/ab',
    },
];

const DEFAULT_VISIBLE_COUNT = 10;


// The template lays categories out in two side-by-side <ul> columns.
// This splits any array roughly in half so it keeps working no matter
// how many items CATEGORIES ends up with.
const splitIntoColumns = (items: CategoryItem[]): [CategoryItem[], CategoryItem[]] => {
    const mid = Math.ceil(items.length / 2);
    return [items.slice(0, mid), items.slice(mid)];
};

const HeaderBottom = () => {

    useStickyHeader();

    // isCategoryOpen/showMore used to be duplicated local useState here even though
    // useCategoryToggle/useMoreCategories already existed for this exact purpose.
    // Now wired to those hooks (Redux-backed) instead, so this dropdown shares state
    // with any other consumer rather than drifting out of sync.
    const { isOpen: isCategoryOpen, toggleCategory, categoryRef: categoryWrapRef } = useCategoryToggle();
    const { isMoreOpen: showMore, toggleMore, closeMore } = useMoreCategories();

    const defaultCategories = CATEGORIES.slice(0, DEFAULT_VISIBLE_COUNT);
    const moreCategories = CATEGORIES.slice(DEFAULT_VISIBLE_COUNT);

    const [defaultCol1, defaultCol2] = splitIntoColumns(defaultCategories);
    const [moreCol1, moreCol2] = splitIntoColumns(moreCategories);

    const moreRef = useRef<HTMLDivElement>(null);
    const [moreHeight, setMoreHeight] = useState(0);

    useEffect(() => {
        if (moreRef.current) {
            // Measure the panel's real content height so the slide
            // animation matches its actual size, not a guessed value.
            setMoreHeight(moreRef.current.scrollHeight);
        }
    }, [showMore]);

    // useCategoryToggle already closes on outside click; also collapse the
    // "more categories" panel so it doesn't stay open on next open.
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (categoryWrapRef.current && !categoryWrapRef.current.contains(e.target as Node)) {
                closeMore();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [categoryWrapRef, closeMore]);

    return (
        <>
            <div className="header-bottom header-bottom-bg-color sticky-bar">
                <div className="container">
                    <div className="header-wrap header-space-between position-relative">
                        <div className="logo logo-width-1 d-block d-lg-none">
                            <Link to="/"><img src="assets/imgs/theme/logo.svg" alt="logo" /></Link>
                        </div>
                        <div className="header-nav d-none d-lg-flex">
                            <div className="main-categori-wrap d-none d-lg-block" ref={categoryWrapRef}>
                                <Link
                                    className={`categories-button-active ${isCategoryOpen ? 'open' : ''}`}
                                    to="#"
                                    onClick={toggleCategory}
                                >
                                    <span className="fi-rs-apps"></span> <span className="et">Browse</span> All Categories
                                    <i className="fi-rs-angle-down"></i>
                                </Link>
                                <div className={`categories-dropdown-wrap categories-dropdown-active-large font-heading ${isCategoryOpen ? 'open' : ''}`}>
                                    <div className="d-flex categori-dropdown-inner">
                                        <ul>
                                            {defaultCol1.map((cat) => (
                                                <li key={cat.category_image}>
                                                    <Link to={cat.category_link}> <img src={cat.category_image} alt="" />{cat.category_name}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                        <ul className="end">
                                            {defaultCol2.map((cat) => (
                                                <li key={cat.category_image}>
                                                    <Link to={cat.category_link}> <img src={cat.category_image} alt="" />{cat.category_name}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div
                                        className="more_slide_open"
                                        ref={moreRef}
                                        style={{
                                            display: 'block',
                                            maxHeight: showMore ? `${moreHeight}px` : '0px',
                                            overflow: 'hidden',
                                            transition: 'max-height 0.4s ease, opacity 0.3s ease',
                                            opacity: showMore ? 1 : 0,
                                        }}
                                    >
                                        <div className="d-flex categori-dropdown-inner">
                                            <ul>
                                                {moreCol1.map((cat) => (
                                                    <li key={cat.category_image}>
                                                        <Link to={cat.category_link}> <img src={cat.category_image} alt="" />{cat.category_name}</Link>
                                                    </li>
                                                ))}
                                            </ul>
                                            <ul className="end">
                                                {moreCol2.map((cat) => (
                                                    <li key={cat.category_image}>
                                                        <Link to={cat.category_link}> <img src={cat.category_image} alt="" />{cat.category_name}</Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    {moreCategories.length > 0 && (
                                        <div className={`more_categories ${showMore ? 'show' : ''}`} onClick={toggleMore}>
                                            <span className="icon"></span>
                                            <span className="heading-sm-1">{showMore ? 'Show less...' : 'Show more...'}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="main-menu main-menu-padding-1 main-menu-lh-2 d-none d-lg-block font-heading">
                                <nav>
                                    <ul>
                                        <li className="hot-deals"><img src="assets/imgs/theme/icons/icon-hot.svg" alt="hot deals" /><Link to="shop-grid-right.html">Deals</Link></li>
                                        <li>
                                            <Link className="active" to="/">Home</Link>
                                        </li>
                                        <li>
                                            <Link to="/page-about">About</Link>
                                        </li>
                                        <li>
                                            <Link to="shop-grid-right.html">Shop <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="sub-menu">
                                                <li><Link to="/shop-grid">Shop Grid – Right Sidebar</Link></li>
                                                <li>
                                                    <Link to="#">Single Product <i className="fi-rs-angle-right"></i></Link>
                                                    <ul className="level-menu level-menu-modify">
                                                        <li><Link to="/shop-product">Product – Vendor Infor</Link></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <Link to="#">Shop Invoice<i className="fi-rs-angle-right"></i></Link>
                                                    <ul className="level-menu level-menu-modify">
                                                        <li><Link to="shop-invoice-1.html">Shop Invoice 1</Link></li>
                                                        <li><Link to="shop-invoice-2.html">Shop Invoice 2</Link></li>
                                                        <li><Link to="shop-invoice-3.html">Shop Invoice 3</Link></li>
                                                        <li><Link to="shop-invoice-4.html">Shop Invoice 4</Link></li>
                                                        <li><Link to="shop-invoice-5.html">Shop Invoice 5</Link></li>
                                                        <li><Link to="shop-invoice-6.html">Shop Invoice 6</Link></li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link to="#">Vendors <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="sub-menu">
                                                <li><Link to="/vendors-grid">Vendors Grid</Link></li>
                                                <li><Link to="/vendor-details">Vendor Details</Link></li>
                                            </ul>
                                        </li>
                                        <li className="position-static">
                                            <Link to="#">Mega menu <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="mega-menu">
                                                <li className="sub-mega-menu sub-mega-menu-width-22">
                                                    <Link className="menu-title" to="#">Fruit & Vegetables</Link>
                                                    <ul>
                                                        <li><Link to="shop-product-right.html">Meat & Poultry</Link></li>
                                                        <li><Link to="shop-product-right.html">Fresh Vegetables</Link></li>
                                                        <li><Link to="shop-product-right.html">Herbs & Seasonings</Link></li>
                                                        <li><Link to="shop-product-right.html">Cuts & Sprouts</Link></li>
                                                        <li><Link to="shop-product-right.html">Exotic Fruits & Veggies</Link></li>
                                                        <li><Link to="shop-product-right.html">Packaged Produce</Link></li>
                                                    </ul>
                                                </li>
                                                <li className="sub-mega-menu sub-mega-menu-width-22">
                                                    <Link className="menu-title" to="#">Breakfast & Dairy</Link>
                                                    <ul>
                                                        <li><Link to="shop-product-right.html">Milk & Flavoured Milk</Link></li>
                                                        <li><Link to="shop-product-right.html">Butter and Margarine</Link></li>
                                                        <li><Link to="shop-product-right.html">Eggs Substitutes</Link></li>
                                                        <li><Link to="shop-product-right.html">Marmalades</Link></li>
                                                        <li><Link to="shop-product-right.html">Sour Cream</Link></li>
                                                        <li><Link to="shop-product-right.html">Cheese</Link></li>
                                                    </ul>
                                                </li>
                                                <li className="sub-mega-menu sub-mega-menu-width-22">
                                                    <Link className="menu-title" to="#">Meat & Seafood</Link>
                                                    <ul>
                                                        <li><Link to="shop-product-right.html">Breakfast Sausage</Link></li>
                                                        <li><Link to="shop-product-right.html">Dinner Sausage</Link></li>
                                                        <li><Link to="shop-product-right.html">Chicken</Link></li>
                                                        <li><Link to="shop-product-right.html">Sliced Deli Meat</Link></li>
                                                        <li><Link to="shop-product-right.html">Wild Caught Fillets</Link></li>
                                                        <li><Link to="shop-product-right.html">Crab and Shellfish</Link></li>
                                                    </ul>
                                                </li>
                                                <li className="sub-mega-menu sub-mega-menu-width-34">
                                                    <div className="menu-banner-wrap">
                                                        <Link to="shop-product-right.html"><img src="assets/imgs/banner/banner-menu.png" alt="Nest" /></Link>
                                                        <div className="menu-banner-content">
                                                            <h4>Hot deals</h4>
                                                            <h3>
                                                                Don't miss<br /> Trending
                                                            </h3>
                                                            <div className="menu-banner-price">
                                                                <span className="new-price text-success">Save to 50%</span>
                                                            </div>
                                                            <div className="menu-banner-btn">
                                                                <Link to="shop-product-right.html">Shop now</Link>
                                                            </div>
                                                        </div>
                                                        <div className="menu-banner-discount">
                                                            <h3>
                                                                <span>25%</span> off
                                                            </h3>
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link to="blog-category-grid.html">Blog <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="sub-menu">
                                                <li><Link to="/blog-grid">Blog Category Grid</Link></li>
                                                <li>
                                                    <Link to="#">Single Post <i className="fi-rs-angle-right"></i></Link>
                                                    <ul className="level-menu level-menu-modify">
                                                        <li><Link to="/blog-post">Right Sidebar</Link></li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link to="#">Pages <i className="fi-rs-angle-down"></i></Link>
                                            <ul className="sub-menu">
                                                <li><Link to="/page-about">About Us</Link></li>
                                                <li><Link to="/page-contact">Contact</Link></li>
                                                <li><Link to="/page-account">My Account</Link></li>
                                                <li><Link to="/page-login">Login</Link></li>
                                                <li><Link to="/page-register">Register</Link></li>
                                                <li><Link to="/page-forgot-password">Forgot password</Link></li>
                                                <li><Link to="/page-reset-password">Reset password</Link></li>
                                                <li><Link to="/page-purchase-guide">Purchase Guide</Link></li>
                                                <li><Link to="/page-privacy-policy">Privacy Policy</Link></li>
                                                <li><Link to="/page-terms">Terms of Service</Link></li>
                                                <li><Link to="/page-404">404 Page</Link></li>
                                            </ul>
                                        </li>
                                        <li>
                                            <Link to="/page-contact">Contact</Link>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                        <div className="hotline d-none d-lg-flex">
                            <img src="assets/imgs/theme/icons/icon-headphone.svg" alt="hotline" />
                            <p>1900 - 888<span>24/7 Support Center</span></p>
                        </div>
                        <div className="header-action-icon-2 d-block d-lg-none">
                            <div className="burger-icon burger-icon-white">
                                <span className="burger-icon-top"></span>
                                <span className="burger-icon-mid"></span>
                                <span className="burger-icon-bottom"></span>
                            </div>
                        </div>
                        <div className="header-action-right d-block d-lg-none">
                            <div className="header-action-2">
                                <div className="header-action-icon-2">
                                    <Link to="shop-wishlist.html">
                                        <img alt="Nest" src="assets/imgs/theme/icons/icon-heart.svg" />
                                        <span className="pro-count white">4</span>
                                    </Link>
                                </div>
                                <div className="header-action-icon-2">
                                    <Link className="mini-cart-icon" to="shop-cart.html">
                                        <img alt="Nest" src="assets/imgs/theme/icons/icon-cart.svg" />
                                        <span className="pro-count white">2</span>
                                    </Link>
                                    <div className="cart-dropdown-wrap cart-dropdown-hm2">
                                        <ul>
                                            <li>
                                                <div className="shopping-cart-img">
                                                    <Link to="shop-product-right.html"><img alt="Nest" src="assets/imgs/shop/thumbnail-3.jpg" /></Link>
                                                </div>
                                                <div className="shopping-cart-title">
                                                    <h4><Link to="shop-product-right.html">Plain Striola Shirts</Link></h4>
                                                    <h3><span>1 × </span>₹800.00</h3>
                                                </div>
                                                <div className="shopping-cart-delete">
                                                    <Link to="#"><i className="fi-rs-cross-small"></i></Link>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="shopping-cart-img">
                                                    <Link to="shop-product-right.html"><img alt="Nest" src="assets/imgs/shop/thumbnail-4.jpg" /></Link>
                                                </div>
                                                <div className="shopping-cart-title">
                                                    <h4><Link to="shop-product-right.html">Macbook Pro 2022</Link></h4>
                                                    <h3><span>1 × </span>₹3500.00</h3>
                                                </div>
                                                <div className="shopping-cart-delete">
                                                    <Link to="#"><i className="fi-rs-cross-small"></i></Link>
                                                </div>
                                            </li>
                                        </ul>
                                        <div className="shopping-cart-footer">
                                            <div className="shopping-cart-total">
                                                <h4>Total <span>₹383.00</span></h4>
                                            </div>
                                            <div className="shopping-cart-button">
                                                <Link to="shop-cart.html">View cart</Link>
                                                <Link to="shop-checkout.html">Checkout</Link>
                                            </div>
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

export default HeaderBottom