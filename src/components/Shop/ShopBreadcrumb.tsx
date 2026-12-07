import { } from 'react';
import { Link } from 'react-router-dom';


const ShopBreadcrumb = () => {

    return (
        <>
            <div className="page-header mt-30 mb-50">
                <div className="container">
                    <div className="archive-header">
                        <div className="row align-items-center">
                            <div className="col-xl-3">
                                <h1 className="mb-15">Snack</h1>
                                <div className="breadcrumb">
                                    <Link to="/" rel="nofollow"><i className="fi-rs-home mr-5"></i>Home</Link>
                                    <span></span> Shop <span></span> Snack
                                </div>
                            </div>
                            <div className="col-xl-9 text-end d-none d-xl-block">
                                <ul className="tags-list">
                                    <li className="hover-up">
                                        <Link to="blog-category-grid.html">Cabbage<i className="fi-rs-cross ml-10"></i></Link>
                                    </li>
                                    <li className="hover-up active">
                                        <Link to="blog-category-grid.html">Broccoli<i className="fi-rs-cross ml-10"></i></Link>
                                    </li>
                                    <li className="hover-up">
                                        <Link to="blog-category-grid.html">Artichoke<i className="fi-rs-cross ml-10"></i></Link>
                                    </li>
                                    <li className="hover-up">
                                        <Link to="blog-category-grid.html">Celery<i className="fi-rs-cross ml-10"></i></Link>
                                    </li>
                                    <li className="hover-up mr-0">
                                        <Link to="blog-category-grid.html">Spinach<i className="fi-rs-cross ml-10"></i></Link>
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

export default ShopBreadcrumb
