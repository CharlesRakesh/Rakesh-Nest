import { } from 'react';
import StickyBox from "react-sticky-box";
import PriceRangeFilter from "../../components/PriceRangeFilter/PriceRangeFilter";


const ShopPrimarySidebar = () => {

    return (
        <>
            <StickyBox offsetTop={100} offsetBottom={50}>
                <div className="theiaStickySidebar">
                    <div className="sidebar-widget widget-category-2 mb-30">
                        <h5 className="section-title style-1 mb-30">Category</h5>
                        <ul>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-1.svg" alt="" />Milks &amp; Dairies</a><span className="count">3</span>
                            </li>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-2.svg" alt="" />Clothing</a><span className="count">4</span>
                            </li>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-3.svg" alt="" />Pet Foods </a><span className="count">2</span>
                            </li>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-4.svg" alt="" />Baking material</a><span className="count">3</span>
                            </li>
                            <li>
                                <a href="shop-grid-right.html"> <img src="assets/imgs/theme/icons/category-5.svg" alt="" />Fresh Fruit</a><span className="count">3</span>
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

export default ShopPrimarySidebar
