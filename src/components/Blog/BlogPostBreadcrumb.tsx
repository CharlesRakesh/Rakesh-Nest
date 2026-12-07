import { } from 'react';
import { Link } from 'react-router-dom';


const BlogPostBreadcrumb = () => {

    return (
        <>
            <div className="page-header breadcrumb-wrap">
                <div className="container">
                    <div className="breadcrumb">
                        <Link to="/" rel="nofollow"><i className="fi-rs-home mr-5"></i>Home</Link>
                        <span></span> <Link to="shop-grid-right.html">Recipes</Link> <span></span> Best smartwatch 2024: the top wearables you can buy today
                    </div>
                </div>
            </div>
        </>
    )
}

export default BlogPostBreadcrumb;