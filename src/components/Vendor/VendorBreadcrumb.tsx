import { } from 'react';
import { Link } from 'react-router-dom';


const VendorBreadcrumb = () => {

    return (
        <>
            <div className="page-header breadcrumb-wrap">
                    <div className="container">
                        <div className="breadcrumb">
                            <Link to="/" rel="nofollow"><i className="fi-rs-home mr-5"></i>Home</Link>
                            <span></span> Store <span></span> Nest Food
                        </div>
                    </div>
                </div>
        </>
    )
}

export default VendorBreadcrumb
