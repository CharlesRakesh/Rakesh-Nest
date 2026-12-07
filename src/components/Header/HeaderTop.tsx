import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from 'react-router-dom';


const HeaderTop = () => {

    const messages = [
        "100% Secure delivery without contacting the courier",
        "Supper Value Deals - Save more with coupons",
        "Trendy 25silver jewelry, save up 35% off today",
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % messages.length);
        }, 3000);

        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <div className="mobile-promotion">
                <span>Grand opening, <strong>up to 15%</strong> off all items. Only <strong>3 days</strong> left</span>
            </div>
            <div className="header-top header-top-ptb-1 d-none d-lg-block">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-3 col-lg-4">
                            <div className="header-info">
                                <ul>
                                    <li><Link to="/page-about">About Us</Link></li>
                                    <li><Link to="/page-account" state={{ activeTab: "dashboard" }}>My Account</Link></li>
                                    <li><Link to="/shop-wishlist">Wishlist</Link></li>
                                    <li><Link to="/page-account" state={{ activeTab: "track-orders" }}>Order Tracking</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-4">
                            <div className="text-center">
                                <div id="news-flash" className="d-inline-block">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={index}
                                            initial={{ y: 14, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: -14, opacity: 0 }}
                                            transition={{
                                                duration: 0.6,
                                                ease: "easeInOut",
                                            }}
                                        >
                                            {messages[index]}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4">
                            <div className="header-info header-info-right">
                                <ul>
                                    <li>Need help? Call Us: <strong className="text-brand"> + 1800 900</strong></li>
                                    <li>
                                        <Link className="language-dropdown-active" to="#">English <i className="fi-rs-angle-small-down"></i></Link>
                                        <ul className="language-dropdown">
                                            <li>
                                                <Link to="#"><img src="assets/imgs/theme/flag-fr.png" alt="" />Français</Link>
                                            </li>
                                            <li>
                                                <Link to="#"><img src="assets/imgs/theme/flag-dt.png" alt="" />Deutsch</Link>
                                            </li>
                                            <li>
                                                <Link to="#"><img src="assets/imgs/theme/flag-ru.png" alt="" />Pусский</Link>
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link className="language-dropdown-active" to="#">USD <i className="fi-rs-angle-small-down"></i></Link>
                                        <ul className="language-dropdown">
                                            <li>
                                                <Link to="#"><img src="assets/imgs/theme/flag-fr.png" alt="" />INR</Link>
                                            </li>
                                            <li>
                                                <Link to="#"><img src="assets/imgs/theme/flag-dt.png" alt="" />MBP</Link>
                                            </li>
                                            <li>
                                                <Link to="#"><img src="assets/imgs/theme/flag-ru.png" alt="" />EU</Link>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HeaderTop