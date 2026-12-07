import { } from "react";
import { Link } from 'react-router-dom';
import SectionComment from '../../components/SectionComment/SectionComment';


const PurchaseGuide = () => {

    return (
        <>
            <SectionComment start="Start Breadcrumb" end="End Breadcrumb">
                <div className="page-header breadcrumb-wrap">
                    <div className="container">
                        <div className="breadcrumb">
                            <Link to="/" rel="nofollow"><i className="fi-rs-home mr-5"></i>Home</Link>
                            <span></span> Pages <span></span> Purchase Guide
                        </div>
                    </div>
                </div>
            </SectionComment>

            <SectionComment start="Start Purchase Guide" end="End Purchase Guide">
                <div className="page-content pt-50">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-10 col-lg-12 m-auto">
                                <div className="row">
                                    <div className="col-lg-12">
                                        <div className="single-page pr-30 mb-lg-0 mb-sm-5">
                                            <div className="single-header style-2">
                                                <h2>Purchase Guide</h2>
                                            </div>
                                            <figure className="border-radius-15 mb-30">
                                                <img className="border-radius-15" src="assets/imgs/page/guide-1.png" alt="" />
                                            </figure>
                                            <div className="single-content mb-50">
                                                <h3>1. Account Registering</h3>
                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla modi dolores neque omnis ipsa? Quia, nam voluptas! Aut, magnam molestias:</p>
                                                <ul className="mb-30">
                                                    <li>Name (required)</li>
                                                    <li>Age (required)</li>
                                                    <li>Date of birth (required)</li>
                                                    <li>Passport/ ID no. (required)</li>
                                                    <li>Current career (required)</li>
                                                    <li>Mobile phone numbers (required)</li>
                                                    <li>Email address (required)</li>
                                                    <li>Hobbies &amp; interests (optional)</li>
                                                    <li>Social profiles (optional)</li>
                                                </ul>
                                                <h3>2. Select Product</h3>
                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit officia necessitatibus repellat placeat aut enim recusandae assumenda adipisci quisquam, deserunt iure veritatis cupiditate modi aspernatur accusantium, mollitia doloribus. Velit, iste.</p>
                                                <h3>3. Confirm Order Content</h3>
                                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Libero ut autem sed! Assumenda, nostrum non doloribus tenetur, pariatur veritatis harum natus ipsam maiores dolorem repudiandae laboriosam, cupiditate odio earum eum?</p>
                                                <h3>4.Transaction Completed</h3>
                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam nesciunt nam aut magnam libero aspernatur eaque praesentium? Tempore labore quis neque? Magni.</p>
                                                <h3>5. Accepted Credit Cards</h3>
                                                <ul>
                                                    <li>Visa</li>
                                                    <li>Mastercards</li>
                                                    <li>American Express</li>
                                                    <li>Discover</li>
                                                </ul>
                                                <span>*Taxes are calculated by your local bank and location.</span>
                                                <h3 className="mt-30">6. Download and Setup</h3>
                                                <ul>
                                                    <li>Updated content on a regular basis</li>
                                                    <li>Secure &amp; hassle-free payment</li>
                                                    <li>1-click checkout</li>
                                                    <li>Easy access &amp; smart user dashboard</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionComment>
        </>
    )
}

export default PurchaseGuide
