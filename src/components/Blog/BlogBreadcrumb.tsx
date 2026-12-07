import { } from 'react';
import { Link } from 'react-router-dom';


const BlogBreadcrumb = () => {

    return (
        <>
            <div className="page-header mt-30 mb-75">
                <div className="container">
                    <div className="archive-header">
                        <div className="row align-items-center">
                            <div className="col-xl-3">
                                <h1 className="mb-15">Blog &amp; News</h1>
                                <div className="breadcrumb">
                                    <Link to="/" rel="nofollow"><i className="fi-rs-home mr-5"></i>Home</Link>
                                    <span></span> Blog &amp; News
                                </div>
                            </div>
                            <div className="col-xl-9 text-end d-none d-xl-block">
                                <ul className="tags-list">
                                    <li className="hover-up">
                                        <Link to="blog-category-grid.html">Shopping<i className="fi-rs-cross ml-10"></i></Link>
                                    </li>
                                    <li className="hover-up active">
                                        <Link to="blog-category-grid.html">Recips<i className="fi-rs-cross ml-10"></i></Link>
                                    </li>
                                    <li className="hover-up">
                                        <Link to="blog-category-grid.html">Kitchen<i className="fi-rs-cross ml-10"></i></Link>
                                    </li>
                                    <li className="hover-up">
                                        <Link to="blog-category-grid.html">News<i className="fi-rs-cross ml-10"></i></Link>
                                    </li>
                                    <li className="hover-up mr-0">
                                        <Link to="blog-category-grid.html">Food<i className="fi-rs-cross ml-10"></i></Link>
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

export default BlogBreadcrumb
