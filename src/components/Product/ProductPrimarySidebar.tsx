import { } from 'react';
import StickyBox from "react-sticky-box";
import PriceRangeFilter from "../../components/PriceRangeFilter/PriceRangeFilter";


const ProductPrimarySidebar = () => {

    return (
        <>
            <StickyBox offsetTop={100} offsetBottom={50}>
                <div className="theiaStickySidebar">
                    <div className="sidebar-widget widget-delivery mb-30 bg-grey-9 box-shadow-none">
                        <h5 className="section-title style-3 mb-20">Delivery</h5>
                        <ul>
                            <li>
                                <i className="fi fi-rs-marker mr-10 text-brand"></i>
                                <span>
                                    5171 W Campbell Ave <br />
                                    undefined Kent, Utah 53127 <br />United States
                                </span>
                                <a href="#" className="change float-end">Change</a>
                            </li>
                            <li className="mt-10">
                                <svg id="Layer_1" version="1.1" viewBox="0 0 19.88 13.55" width="18px" height="18px" className="mr-10">
                                    <path d="M19.88,7.1v.83s-.34,2.74-.34,2.74c-.08.63-.62,1.17-1.23,1.18h-.99c-.22.94-.99,1.65-1.93,1.7s-1.77-.7-1.77-1.69h-7.18c-.21.93-.99,1.64-1.93,1.69s-1.76-.69-1.77-1.68h-.89c-.64-.03-1.14-.62-1.06-1.26l.16-1.37c.03-.22.26-.35.44-.33.21.02.35.18.38.42h10.87s.97-8.11.97-8.11c.02-.21-.1-.35-.31-.36H3.31c-.32,0-.53.21-.57.52l-.05.38c-.03.24-.24.39-.45.37s-.39-.22-.37-.46c.02-.18.03-.34.07-.54C2.05.55,2.57,0,3.19,0h10.13c.7,0,1.2.6,1.13,1.29l-.09.82h2.7c.74.01,1.42.5,1.66,1.21l.93,2.83c.1.32.2.63.24.94ZM15.51,6.28l.2-1.69c.06-.4.39-.77.81-.77h1.48c-.1-.48-.47-.84-.95-.85h-2.8s-.76,6.34-.76,6.34h5.38s.15-1.25.15-1.25c.04-.29.05-.56.02-.86h-2.76c-.49,0-.84-.41-.78-.92ZM18.83,6.35l-.55-1.69h-1.75s-.2,1.7-.2,1.7h2.5ZM2.92,11.01c.16-.36.37-.6.65-.85h-1.88s-.06.54-.06.54c-.02.17.15.3.3.3h.99ZM12.46,11.01l.1-.85h-6.62c.25.26.4.52.5.85h6.03ZM13.8,11.01c.15-.35.36-.57.65-.84h-1.06s-.1.84-.1.84h.51ZM18.74,10.5l.04-.33h-1.96c.24.24.4.51.5.85h.94c.26-.01.46-.26.49-.52ZM4.49,12.7c.61-.05,1.08-.53,1.16-1.11.07-.55-.32-1.01-.88-1-.6.02-1.11.5-1.2,1.1-.04.29.04.55.23.75.16.17.4.29.69.26ZM15.38,12.7c.62-.05,1.1-.55,1.16-1.15.05-.52-.32-.95-.84-.96-.63,0-1.18.5-1.25,1.14-.06.55.36,1.01.93.97Z" fill="#3BB77E"></path>
                                    <path d="M4.26,3.81H.93c-.25,0-.43-.15-.45-.4-.02-.22.15-.45.41-.45h3.34c.24,0,.41.17.43.38s-.13.46-.41.46Z" fill="#3BB77E"></path>
                                    <path d="M3.32,7.2c.27,0,.42.21.42.43,0,.24-.18.42-.44.42H.43C.18,8.05,0,7.85,0,7.63s.17-.43.43-.43h2.9Z" fill="#3BB77E"></path>
                                    <path d="M3.59,5.93h-1.88c-.25,0-.42-.18-.43-.4,0-.24.17-.44.43-.44h1.86c.24,0,.41.18.42.41,0,.21-.15.44-.4.44Z" fill="#3BB77E"></path>
                                </svg>
                                <strong style={{ color: '#253D4E' }}> Express Delivery within 10 Minutes </strong>
                            </li>
                            <li className="hr"><span></span></li>
                        </ul>
                        <h5 className="section-title style-3 mb-20">Return &amp; Warranty</h5>
                        <ul>
                            <li>
                                <i className="fi fi-rs-shield-check mr-10 text-brand"></i>
                                <span> 100% Authentic </span>
                            </li>
                            <li>
                                <i className="fi fi-rs-time-forward-ten mr-10 text-brand"></i>
                                <span> 10 Days Return </span>
                            </li>
                            <li>
                                <i className="fi fi-rs-diploma mr-10 text-brand"></i>
                                <span> 12 Months Warranty </span>
                            </li>
                        </ul>
                    </div>
                    <div className="sidebar-widget widget-vendor mb-30 bg-grey-9 box-shadow-none">
                        <h5 className="section-title style-3 mb-20">Vendor</h5>
                        <div className="vendor-logo d-flex mb-30">
                            <img src="assets/imgs/vendor/vendor-18.svg" alt="" />
                            <div className="vendor-name ml-15">
                                <h6>
                                    <a href="vendor-details-2.html">Noodles Co.</a>
                                </h6>
                                <div className="product-rate-cover text-end">
                                    <div className="product-rate d-inline-block">
                                        <div className="product-rating" style={{ width: '90%' }}></div>
                                    </div>
                                    <span className="font-small ml-5 text-muted"> (32 reviews)</span>
                                </div>
                            </div>
                        </div>
                        <ul className="contact-infor">
                            <li><img src="assets/imgs/theme/icons/icon-location.svg" alt="" /><strong>Address: </strong> <span>5171 W Campbell Ave undefined Kent, Utah 53127 United States</span></li>
                            <li><img src="assets/imgs/theme/icons/icon-contact.svg" alt="" /><strong>Contact Seller:</strong><span>(+91) - 540-025-553</span></li>
                            <li className="hr"><span></span></li>
                        </ul>
                        <div className="d-flex justify-content-between">
                            <div>
                                <p className="text-brand font-xs">Rating</p>
                                <h4 className="mb-0">92%</h4>
                            </div>
                            <div>
                                <p className="text-brand font-xs">Ship on time</p>
                                <h4 className="mb-0">100%</h4>
                            </div>
                            <div>
                                <p className="text-brand font-xs">Chat response</p>
                                <h4 className="mb-0">89%</h4>
                            </div>
                        </div>
                        <ul>
                            <li className="hr"><span></span></li>
                        </ul>
                        <p>Become a Vendor? <a href="page-register.html"> Register now</a></p>
                    </div>
                    <div className="sidebar-widget widget-category-2 mb-30">
                        <h5 className="section-title style-1 mb-30">Category</h5>
                        <ul>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-1.svg" alt="" />Milks &amp; Dairies</a><span className="count">30</span>
                            </li>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-2.svg" alt="" />Clothing</a><span className="count">35</span>
                            </li>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-3.svg" alt="" />Pet Foods </a><span className="count">42</span>
                            </li>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-4.svg" alt="" />Baking material</a><span className="count">68</span>
                            </li>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-5.svg" alt="" />Fresh Fruit</a><span className="count">87</span>
                            </li>
                        </ul>
                    </div>
                    <div className="sidebar-widget price_range range mb-30">
                        <h5 className="section-title style-1 mb-30">Fill by price</h5>
                        <PriceRangeFilter
                            min={0}
                            max={2000}
                            step={5}
                            initialMin={500}
                            initialMax={1000}
                            currencySymbol="₹"
                        />
                        <div className="list-group">
                            <div className="list-group-item mb-10 mt-10">
                                <label className="fw-900">Color</label>
                                <div className="custome-checkbox">
                                    <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox1" value="" />
                                    <label className="form-check-label" htmlFor="exampleCheckbox1"><span>Red (56)</span></label>
                                    <br />
                                    <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox2" value="" />
                                    <label className="form-check-label" htmlFor="exampleCheckbox2"><span>Green (78)</span></label>
                                    <br />
                                    <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox3" value="" />
                                    <label className="form-check-label" htmlFor="exampleCheckbox3"><span>Blue (54)</span></label>
                                </div>
                                <label className="fw-900 mt-15">Item Condition</label>
                                <div className="custome-checkbox">
                                    <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox11" value="" />
                                    <label className="form-check-label" htmlFor="exampleCheckbox11"><span>New (1506)</span></label>
                                    <br />
                                    <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox21" value="" />
                                    <label className="form-check-label" htmlFor="exampleCheckbox21"><span>Refurbished (27)</span></label>
                                    <br />
                                    <input className="form-check-input" type="checkbox" name="checkbox" id="exampleCheckbox31" value="" />
                                    <label className="form-check-label" htmlFor="exampleCheckbox31"><span>Used (45)</span></label>
                                </div>
                            </div>
                        </div>
                        <a href="shop-grid-right.html" className="btn btn-sm btn-default">Apply <i className="fi-rs-filter mr-5"></i></a>
                    </div>
                    <div className="sidebar-widget product-sidebar mb-30 p-30 bg-grey border-radius-10">
                        <h5 className="section-title style-1 mb-30">New products</h5>
                        <div className="single-post clearfix">
                            <div className="image">
                                <img src="assets/imgs/shop/thumbnail-3.jpg" alt="#" />
                            </div>
                            <div className="content pt-10">
                                <h5><a href="shop-product-detail.html">Chen Cardigan</a></h5>
                                <p className="price mb-0 mt-5">₹ 99.50</p>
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
                                <h6><a href="shop-product-detail.html">Chen Sweater</a></h6>
                                <p className="price mb-0 mt-5">₹ 89.50</p>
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
                                <h6><a href="shop-product-detail.html">Colorful Jacket</a></h6>
                                <p className="price mb-0 mt-5">₹ 25</p>
                                <div className="product-rate">
                                    <div className="product-rating" style={{ width: '60%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="banner-img wow fadeIn mb-lg-0 animated d-lg-block d-none animated" style={{ visibility: 'visible' }}>
                        <img src="assets/imgs/banner/banner-11.png" alt="" />
                        <div className="banner-text">
                            <span>Oganic</span>
                            <h4>
                                Save 17% <br />
                                on <span className="text-brand">Oganic</span><br />
                                Juice
                            </h4>
                        </div>
                    </div>
                </div>
            </StickyBox>
        </>
    )
}

export default ProductPrimarySidebar
