import { useState, useRef } from 'react';
import Countdown from './Countdown';

const Offer = () => {

    const [isOpen, setIsOpen] = useState(true);

    const modalRef = useRef<HTMLDivElement>(null);

    if (!isOpen) return null;

    const handleOutsideClick = (e: React.MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
            setIsOpen(false);
        }
    };

    return (
        <>
            <div className="modal-backdrop fade show" onClick={() => setIsOpen(false)}></div>
            <div className="modal fade custom-modal show" onMouseDown={handleOutsideClick} id="onloadModal" tabIndex={-1} aria-labelledby="onloadModalLabel" style={{ paddingRight: '0px', display: 'block' }} aria-modal="true" role="dialog">
                <div className="modal-dialog">
                    <div className="modal-content" ref={modalRef}>
                        <button type="button" className="btn-close" onClick={() => setIsOpen(false)} aria-label="Close"></button>
                        <div className="modal-body">
                            <div className="deal" style={{ backgroundImage: "url('assets/imgs/banner/popup-1.png')" }}>
                                <div className="deal-top">
                                    <h6 className="mb-10 text-brand-2">Deal of the Day</h6>
                                </div>
                                <div className="deal-content detail-info">
                                    <h4 className="product-title">Organic fruit for your family's health</h4>
                                    <div className="clearfix product-price-cover">
                                        <div className="product-price primary-color float-left">
                                            <span className="current-price text-brand">₹38</span>
                                            <span>
                                                <span className="save-price font-md color3 ml-15">26% Off</span>
                                                <span className="old-price font-md ml-15">₹52</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="deal-bottom">
                                    <p className="mb-20">Hurry Up! Offer End In:</p>
                                    <Countdown targetDate="2026-08-20T23:59:59" />
                                    <div className="product-detail-rating">
                                        <div className="product-rate-cover text-end">
                                            <div className="product-rate d-inline-block">
                                                <div className="product-rating" style={{ width: '90%' }}></div>
                                            </div>
                                            <span className="font-small ml-5 text-muted"> (32 rates)</span>
                                        </div>
                                    </div>
                                    <a href="shop-grid-right.html" className="btn hover-up">Shop Now <i className="fi-rs-arrow-right"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Offer